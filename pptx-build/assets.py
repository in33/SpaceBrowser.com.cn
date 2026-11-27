import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Ellipse
import numpy as np

INK = "#E8ECFF"; BLUE = "#7AA2FF"; VIOLET = "#A78BFA"; TEAL = "#5EEAD4"; AMBER = "#FBBF24"; LINE = "#3D4577"; DIM = "#6B7399"

# ---------- 封面装饰：同心轨道 + 太阳 + 行星 (1400x1100) ----------
fig, ax = plt.subplots(figsize=(14, 11), dpi=100)
ax.set_xlim(-5.2, 5.2); ax.set_ylim(-4.1, 4.1)
ax.set_aspect("equal"); ax.axis("off")
for r, a in [(1.1, 0.9), (1.9, 0.65), (2.7, 0.5), (3.5, 0.35)]:
    ax.add_patch(plt.Circle((0, 0), r, fill=False, ec=LINE, lw=1.6, alpha=a))
# 太阳
ax.add_patch(plt.Circle((0, 0), 0.62, color=AMBER, alpha=0.22))
ax.add_patch(plt.Circle((0, 0), 0.42, color=AMBER, alpha=0.45))
ax.add_patch(plt.Circle((0, 0), 0.26, color="#FFD76A"))
# 行星
planets = [(1.1, 35, BLUE, 0.11), (1.9, 130, TEAL, 0.09), (2.7, 215, VIOLET, 0.13), (3.5, 300, BLUE, 0.10)]
for r, deg, c, s in planets:
    x, y = r * np.cos(np.radians(deg)), r * np.sin(np.radians(deg))
    ax.add_patch(plt.Circle((x, y), s, color=c))
    ax.add_patch(plt.Circle((x, y), s * 2.2, color=c, alpha=0.18))
# 土星环点缀
x, y = 2.7 * np.cos(np.radians(215)), 2.7 * np.sin(np.radians(215))
ax.add_patch(plt.Circle((x, y), 0.22, fill=False, ec="#F0D8AA", lw=1.4, alpha=0.8))
plt.savefig("/workspace/pptx-build/hero_orbits_1400x1100.png", transparent=True, bbox_inches="tight", pad_inches=0)
plt.close()

# ---------- 3D 透视轨道示意 (1050x690) ----------
fig, ax = plt.subplots(figsize=(10.5, 6.9), dpi=100)
ax.set_xlim(-5.5, 5.5); ax.set_ylim(-3.3, 3.3)
ax.set_aspect("equal"); ax.axis("off")
squash = 0.42
for r, a in [(1.0, 0.95), (1.9, 0.7), (2.8, 0.5), (3.7, 0.35)]:
    ax.add_patch(Ellipse((0, 0), r * 2, r * 2 * squash, fill=False, ec=LINE, lw=1.8, alpha=a))
ax.add_patch(Ellipse((0, 0), 1.15, 1.15 * squash, color=AMBER, alpha=0.25))
ax.add_patch(plt.Circle((0, 0), 0.27, color="#FFD76A"))
ax.scatter([0], [0], s=2200, color=AMBER, alpha=0.12, zorder=0)
pts = [(1.0, 20, BLUE, 90), (1.9, 205, TEAL, 70), (2.8, 340, VIOLET, 120), (3.7, 150, BLUE, 85)]
for r, deg, c, s in pts:
    x, y = r * np.cos(np.radians(deg)), r * np.sin(np.radians(deg)) * squash
    ax.scatter([x], [y], s=s, color=c, zorder=5)
    ax.scatter([x], [y], s=s * 4, color=c, alpha=0.18, zorder=4)
plt.savefig("/workspace/pptx-build/orbit3d_1050x690.png", transparent=True, bbox_inches="tight", pad_inches=0)
plt.close()
print("assets done")
