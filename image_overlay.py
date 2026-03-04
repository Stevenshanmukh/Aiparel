import json
import numpy as np
import cv2
from PIL import Image

def order_quad(quad):
    # expects TL,TR,BR,BL already; keep for safety
    return np.array(quad, dtype=np.float32)

def cover_fit_rgba(design_rgba, target_w, target_h):
    dh, dw = design_rgba.shape[:2]
    aspect_t = target_w / target_h
    aspect_d = dw / dh

    pil = Image.fromarray(cv2.cvtColor(design_rgba, cv2.COLOR_BGRA2RGBA))
    if aspect_d > aspect_t:
        new_w = int(round(dh * aspect_t))
        x0 = (dw - new_w) // 2
        pil = pil.crop((x0, 0, x0 + new_w, dh))
    else:
        new_h = int(round(dw / aspect_t))
        y0 = (dh - new_h) // 2
        pil = pil.crop((0, y0, dw, y0 + new_h))

    pil = pil.resize((target_w, target_h), Image.LANCZOS)
    return cv2.cvtColor(np.array(pil), cv2.COLOR_RGBA2BGRA)

def render_mockup(base_bgr, design_rgba, mask_u8, quad, shading_map_u8=None,
                  use_design_alpha=True, opaque_fill_bgr=(255, 255, 255),
                  shading_strength=1.0, shading_detail_blur=0.0,
                  mask_expand_px=0, mask_feather_px=0.0, print_opacity=1.0,
                  design_aspect_wh=None):
    h, w = base_bgr.shape[:2]
    quad = order_quad(quad)

    # estimate target design size from quad
    def dist(a,b): return float(np.linalg.norm(a-b))
    top_w = dist(quad[0], quad[1])
    bot_w = dist(quad[3], quad[2])
    left_h = dist(quad[0], quad[3])
    right_h = dist(quad[1], quad[2])
    target_w = max(128, int(round(max(top_w, bot_w))))
    target_h = max(128, int(round(max(left_h, right_h))))

    # Optional override so mockup uses the same aspect-ratio normalization that
    # order assets get from Prodigi printAreaSizes.
    if design_aspect_wh and len(design_aspect_wh) == 2:
        try:
            aspect_w = float(design_aspect_wh[0])
            aspect_h = float(design_aspect_wh[1])
            if aspect_w > 0 and aspect_h > 0:
                aspect = aspect_w / aspect_h
                area = float(target_w * target_h)
                target_w = max(128, int(round((area * aspect) ** 0.5)))
                target_h = max(128, int(round(target_w / aspect)))
        except Exception:
            pass

    design_fit = cover_fit_rgba(design_rgba, target_w, target_h)

    src = np.array([[0,0],[target_w-1,0],[target_w-1,target_h-1],[0,target_h-1]], np.float32)
    dst = quad.astype(np.float32)

    M = cv2.getPerspectiveTransform(src, dst)
    warped = cv2.warpPerspective(design_fit, M, (w,h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_TRANSPARENT)

    mask_work = mask_u8.copy()
    expand_px = int(round(mask_expand_px))
    if expand_px != 0:
        ksize = max(3, (abs(expand_px) * 2) + 1)
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (ksize, ksize))
        if expand_px > 0:
            mask_work = cv2.dilate(mask_work, kernel, iterations=1)
        else:
            mask_work = cv2.erode(mask_work, kernel, iterations=1)

    mask_f = (mask_work.astype(np.float32) / 255.0)
    if mask_feather_px and float(mask_feather_px) > 0:
        mask_f = cv2.GaussianBlur(mask_f, (0, 0), float(mask_feather_px))
        mask_f = np.clip(mask_f, 0.0, 1.0)

    warped_rgb = warped[:,:,:3].astype(np.float32) / 255.0
    design_a = (warped[:,:,3].astype(np.float32) / 255.0)
    print_opacity = float(np.clip(print_opacity, 0.0, 1.0))

    if use_design_alpha:
        warped_a = design_a * mask_f * print_opacity
    else:
        # Full overprint mode: flatten transparent pixels to a print-base color,
        # then make the print region fully opaque so underlying logos cannot leak through.
        fill = np.array(opaque_fill_bgr, dtype=np.float32).reshape((1, 1, 3)) / 255.0
        warped_rgb = warped_rgb * design_a[..., None] + fill * (1.0 - design_a[..., None])
        warped_a = mask_f * print_opacity

    # optional shading transfer
    shading_strength = float(np.clip(shading_strength, 0.0, 1.0))
    if shading_map_u8 is not None and shading_strength > 0.0:
        sh = (shading_map_u8.astype(np.float32) / 255.0)
        if shading_detail_blur and float(shading_detail_blur) > 0:
            sh = cv2.GaussianBlur(sh, (0, 0), float(shading_detail_blur))
        sh3 = np.dstack([sh,sh,sh])
        sh3 = 0.65 + 0.7 * sh3   # gentle base transfer
        sh3 = 1.0 + (sh3 - 1.0) * shading_strength
        warped_rgb = np.clip(warped_rgb * sh3, 0, 1)

    base_f = base_bgr.astype(np.float32) / 255.0
    out = base_f*(1-warped_a[...,None]) + warped_rgb*warped_a[...,None]
    return np.clip(out*255.0, 0, 255).astype(np.uint8)

if __name__ == "__main__":
    # ---- Example usage ----
    base = cv2.imread("eco_case.png")
    design = cv2.imread("user_design.png", cv2.IMREAD_UNCHANGED)
    mask = cv2.imread("print_mask.png", cv2.IMREAD_GRAYSCALE)
    shading = cv2.imread("shading_map.png", cv2.IMREAD_GRAYSCALE)

    with open("recipe.json", "r") as f:
        recipe = json.load(f)

    quad = np.array(recipe["quad_tl_tr_br_bl_px"], dtype=np.float32)

    if design is None or base is None or mask is None:
        raise RuntimeError("Missing example files for local render test")
    if design.shape[2] == 3:
        design = cv2.cvtColor(design, cv2.COLOR_BGR2BGRA)

    out = render_mockup(
        base,
        design,
        mask,
        quad,
        shading_map_u8=shading,
        use_design_alpha=False,
        shading_strength=0.45,
        shading_detail_blur=12.0
    )
    cv2.imwrite("mockup_out.png", out)
