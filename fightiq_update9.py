# Fight IQ site update 9: no price on the product cards; the price shows
# only after the video is uploaded, right before payment.
# Run from ~/Desktop/fightiq-site
import pathlib, re

ok = True

def report(path, label, done):
    global ok
    print(f"  {'ok  ' if done else 'FAIL'} {path}: {label}")
    if not done:
        ok = False

def add_import(s, line):
    if line in s:
        return s
    lines = s.split("\n")
    j = max(k for k, l in enumerate(lines) if l.startswith("import "))
    lines.insert(j + 1, line)
    return "\n".join(lines)

# 1. Products page: price block removed from both cards
path = "app/products/ProductsView.tsx"
p = pathlib.Path(path)
if not p.exists():
    report(path, "file not found", False)
else:
    s = p.read_text()
    s2, n = re.subn(
        r'\n?[ \t]*<div className="flex items-baseline gap-2">\s*<span[^>]*>\{REPORT_PRICE\}</span>[\s\S]*?</div>',
        "",
        s,
    )
    if n:
        s = s2
        report(path, f"price removed from the product cards ({n} place{'s' if n > 1 else ''})", True)
    elif "{REPORT_PRICE}" not in s:
        report(path, "price (already removed)", True)
    else:
        report(path, "price (found it but couldn't remove it safely)", False)
    # drop the import if nothing uses it anymore
    if "REPORT_PRICE" in s and s.count("REPORT_PRICE") == 1:
        s = re.sub(r'\nimport \{ REPORT_PRICE \} from "[^"]+";', "", s)
    p.write_text(s)

# 2. Order page, after the upload: show the price clearly above the pay button
path = "app/order/[id]/OrderView.tsx"
p = pathlib.Path(path)
if not p.exists():
    report(path, "file not found", False)
else:
    s = p.read_text()
    anchor = "<GetReportButton orderId={order.id} />"
    block = '''<div className="mb-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/45">{label}</p>
            <p className="mt-2 text-5xl font-semibold tracking-tight">{REPORT_PRICE}</p>
            <p className="mt-1 text-sm text-white/50">One-time payment for this report</p>
          </div>
          '''
    if "{REPORT_PRICE}" in s:
        report(path, "price above the pay button (already done)", True)
    elif s.count(anchor) == 1:
        s = s.replace(anchor, block + anchor)
        s = add_import(s, 'import { REPORT_PRICE } from "../../pricing";')
        p.write_text(s)
        report(path, "price shown above the pay button", True)
    else:
        report(path, "price above the pay button (couldn't find the pay button)", False)

print()
print("All done." if ok else "Some steps FAILED, send me the lines marked FAIL.")
