"""Convert the design artboards (.dc.html) into Next.js page components.

Run once from the repo root:  python3 scripts/convert.py <design-project-dir>
It writes app/**/page.tsx, components/Footer.tsx and app/pages.css.
"""
import json, re, sys, pathlib

SRC = pathlib.Path(sys.argv[1])
ROOT = pathlib.Path(__file__).resolve().parent.parent

BLOBS = {
    "984c7ee69e12fc3a1ea89eae46d2123d": "home-hero.jpg", "d318ada0c4447a3d8289ecfb35ed8217": "home-about.jpg",
    "20a5d281f1e11296506f137c6e03fc39": "about-hero.jpg", "ad829f83e703a6abd7ce84f4f94ce5b4": "portfolio-hero.jpg",
    "5af403c080ae91264e60469d7529e3fc": "digital-market.jpg", "28ffc126e405192b861b778282439419": "venture.jpg",
    "327f4175c07f3f0fca0616393c60f103": "talent.jpg", "c62c3781f852dbc0e1050b2ed58ae45c": "summit-hall.jpg",
    "177b7e30e7b6cdb145f84e30f47c75a8": "summit-guests.jpg", "5e6aa87cf61c57d7255c8736574b8281": "summit-room.jpg",
    "d3e87e7285c4e1f39e8652ec4efe153e": "summit-expo.jpg", "96402d5ad5d2ee82c66b43197800f278": "bamenda-1.jpg",
    "9e4537aed3776fa8c839093102108086": "bamenda-2.jpg", "07f2ab5bcc75ab532e0fb0ae669cc749": "bamenda-3.jpg",
    "30f335e4d101905e81de41c735cea62a": "bertoua-1.jpg", "aa46c1ac0f2b377be6ee8b381bcca9a0": "bertoua-2.jpg",
    "0a040ba1d9d123dce1ff695db52edfab": "bertoua-3.jpg", "0163d52655bf4e25143db9fa49b614d5": "sangmelima.jpg",
    "71e15fbc67ed7a72767016e24f679647": "yaounde-2.jpg", "eece062567d6aae97d4b5d1d1b284742": "far-north.jpg",
    "f205cbbf2b09e1979c2027448653d7c8": "logo-undp.svg", "8b445fb635d61ee3035ac8996d100ca1": "logo-mtn.svg",
    "63384b633cdc8ddfa7a8f307eb50a325": "logo-giz.png", "0609b0c2cfddea451904229cb02c40a7": "logo-enovation.png",
    "476fb74f71b83341eac56c780db90c25": "logo-afrilabs.png", "6ce9dab7ce238fb812efb28f712b37fa": "logo-aims.png",
    "b4b15f0a371da878d57f1f9034089187": "logo-google.png", "7e6f7f08bc570bd8294be5a854a27c75": "logo-aws.png",
    "a56f16a0e66eb00c8aebf14f58639e91": "logo-minpostel.png", "15775804b7e9ecc442e001a38da51f8d": "mh-dark.png",
    "23d19b4b56e5ac31f9a7d1ac5f767a6c": "mh-light.png",
}
PAGES = {  # artboard -> (route dir, css scope)
    "Main.dc.html": ("", "pg-home"), "Programmes.dc.html": ("programmes", "pg-programmes"),
    "Portfolio.dc.html": ("portfolio", "pg-portfolio"), "Insights.dc.html": ("insights", "pg-insights"),
    "About.dc.html": ("about", "pg-about"), "Partner.dc.html": ("partner", "pg-partner"),
}
ROUTES = {"Main": "/", "Programmes": "/programmes", "Portfolio": "/portfolio",
          "Insights": "/insights", "About": "/about", "Partner": "/partner"}
VOID = ["img", "input", "br", "hr", "meta", "link"]


def fix_urls(s):
    s = re.sub(r"/_blob/([0-9a-f]{32})", lambda m: "/images/" + BLOBS[m.group(1)], s)
    s = re.sub(r'href="(\w+)\.dc\.html(#[\w-]+)?"', lambda m: f'href="{ROUTES[m.group(1)]}{m.group(2) or ""}"', s)
    return s


def camel(p):
    p = p.strip()
    if p.startswith("--"):
        return p
    return re.sub(r"-([a-z])", lambda m: m.group(1).upper(), p)


def style_obj(css):
    out = {}
    for decl in [d for d in re.split(r";(?![^(]*\))", css) if d.strip()]:
        k, v = decl.split(":", 1)
        v = v.strip()
        # let grids collapse on phones
        v = re.sub(r"minmax\((\d+)px,\s*1fr\)", r"minmax(min(\1px, 100%), 1fr)", v)
        out[camel(k)] = v  # later declarations win, as in CSS
    return "{{" + ", ".join(f"{json.dumps(k)}: {json.dumps(v)}" for k, v in out.items()) + "}}"


def link_internal(h):
    # internal anchors become next/link so the base path is applied
    def rep(m):
        tag = m.group(0)
        if re.match(r'<a href="/', tag):
            return "<Link" + tag[2:-4] + "</Link>"
        return tag
    return re.sub(r"<a\b[^>]*>.*?</a>", rep, h, flags=re.S)


def to_jsx(h):
    h = fix_urls(h)
    h = link_internal(h)
    h = re.sub(r'src="(/images/[^"]+)"', r'src={withBase("\1")}', h)
    h = re.sub(r"<!--(.*?)-->", lambda m: "{/*" + m.group(1) + "*/}", h, flags=re.S)
    h = re.sub(r'style="([^"]*)"', lambda m: "style=" + style_obj(m.group(1)), h)
    h = h.replace(' class="', ' className="').replace(' for="', ' htmlFor="')
    for t in VOID:
        h = re.sub(rf"<{t}(\b[^>]*?)\s*/?>", rf"<{t}\1 />", h)
    h = re.sub(r"\b(aria-[\w-]+|data-[\w-]+)=", r"\1=", h)
    h = h.replace(" required>", " required />") if False else h
    return h


def scope_css(css, scope):
    out = []
    for rule in re.findall(r"([^{}]+)\{([^{}]*)\}", css):
        sel, body = rule[0].strip(), rule[1]
        if sel in ("body", "a", "a:hover") or sel.startswith("@"):
            continue  # handled globally
        sels = ", ".join(f".{scope} {s.strip()}" for s in sel.split(","))
        out.append(f"{sels}{{{body}}}")
    return "\n".join(out)


def extract(path):
    s = path.read_text()
    title = re.search(r"<title>(.*?)</title>", s).group(1)
    helm = re.search(r"<helmet>(.*?)</helmet>", s, re.S).group(1)
    css = "\n".join(re.findall(r"<style>(.*?)</style>", helm, re.S))
    body = re.search(r"<x-dc>(.*?)</x-dc>", s, re.S).group(1)
    body = re.sub(r"<helmet>.*?</helmet>", "", body, flags=re.S).strip()
    return title, fix_urls(css), body


all_css = []
for art, (route, scope) in PAGES.items():
    title, css, body = extract(SRC / art)
    all_css.append(f"/* {art} */\n" + scope_css(css, scope))
    active = re.search(r'<dc-import name="Header" active="(\w+)"', body).group(1)
    body = re.sub(r'<dc-import name="Header"[^>]*></dc-import>', f'<Header active="{active}" />', body)
    body = re.sub(r'<dc-import name="Footer"[^>]*></dc-import>', "<Footer />", body)
    body = re.sub(r'^<div style="width:100%">', f'<div className="{scope}">', body)
    jsx = to_jsx(body)
    page_title = title.replace("Mountain Hub — ", "")
    meta_title = "Mountain Hub | Building Cameroon’s digital economy" if route == "" else f"{page_title} | Mountain Hub"
    code = (
        'import type { Metadata } from "next";\n'
        'import Link from "next/link";\n'
        'import { withBase } from "@/lib/base";\n'
        'import Header from "@/components/Header";\n'
        'import Footer from "@/components/Footer";\n\n'
        f"export const metadata: Metadata = {{ title: {json.dumps(meta_title)} }};\n\n"
        "export default function Page() {\n  return (\n"
        + "\n".join("    " + l for l in jsx.splitlines())
        + "\n  );\n}\n"
    )
    d = ROOT / "app" / route
    d.mkdir(parents=True, exist_ok=True)
    (d / "page.tsx").write_text(code)

# Footer component
_, _, fbody = extract(SRC / "Footer.dc.html")
(ROOT / "components" / "Footer.tsx").write_text(
    'import Link from "next/link";\nimport { withBase } from "@/lib/base";\n\n'
    "export default function Footer() {\n  return (\n"
    + "\n".join("    " + l for l in to_jsx(fbody).splitlines())
    + "\n  );\n}\n"
)
css_out = "\n\n".join(all_css) + "\n"
css_out = re.sub(r"url\((/images/[^)]+)\)", lambda m: "url(../public" + m.group(1) + ")", css_out)
(ROOT / "app" / "pages.css").write_text(css_out)
print("converted", len(PAGES), "pages")
