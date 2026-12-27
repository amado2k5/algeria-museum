"""Test of the Algeria matcher (countries/algeria-match.json) and the picture screens. Offline; exit code 1 when a case fails."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from openmuseum import country_match, withhold_extra
P = lambda **k: k
C = [("place", P(place=["Algeria"])), ("place", P(place=["Algeria, Kabylia"], culture=["Kabyle"])), ("place", P(place=["Algiers"])), ("place", P(place=["Timgad"])), ("place", P(place=["Constantine, Algeria"])), ("place", P(place=["Oran"])),
 ("place", P(culture=["Algerian"])), ("place", P(place=["Tlemcen"])), ("place", P(place=["Hippo Regius"])), ("place", P(culture=["Kabyle peoples"])),
 ("culture", P(culture=["Tuareg"])), ("culture", P(culture=["Numidian"])), ("culture", P(place=["Mauretania"])),
 ("depicts", P(place=["France"], title=["Street in Algiers"])), ("depicts", P(place=["France"], title=["Arab Women of Algeria"])), ("depicts", P(place=["England"], title=["The Bombardment of Algiers"])),
 (None, P(place=["Niger"], culture=["Tuareg"])), (None, P(place=["Morocco"], culture=["Berber"])), (None, P(place=["Tunisia"], culture=["Numidian"])), (None, P(place=["France"], text=["gilt bronze and Algerian onyx"])),
 (None, P(place=["United States"], title=["Algiers, Louisiana"])), (None, P(place=["Rome"], title=["Arch of Constantine"])), (None, P(place=["Italy"], title=["Medea and Jason"])), (None, P(place=["United States"], title=["Portrait of Horatio Alger"])),
 (None, P(place=["Turkey, Constantinople"])), (None, P(place=["France"], title=["Emperor Constantine"])), (None, P(place=["Scotland, Oransay"])), (None, P(title=["Outward Bound, The Mauretania"])), (None, P(title=["[Ferryboat \"Algiers\", New Orleans, Louisiana]"])), (None, P(title=["Midae aures asini"])), ("place", P(place=["Aurès"]))]
bad = 0
for want, f in C:
    r = country_match("algeria", **f)
    if r["tier"] != want: bad += 1; print("FAIL", want, r["tier"], f, r.get("reason"), r.get("terms"))
W = [(True, "Slave market in Algiers", "painting"), (True, "Execution of a prisoner, Algiers", "photograph"), (True, "Nude Algerian woman", "photograph"), (True, "Caricatured Algerian, from the series Coins of All Nations", "print"), (True, "Refugees at the Tunisian border", "photograph"), (False, "The Harbour of Algiers", "engraving"), (False, "Woman's fibula, Kabylia", "jewelry"), (False, "Ruins of Timgad", "photograph")]
for want, t, k in W:
    g = bool(withhold_extra("algeria", t, "", k).get("image_withheld"))
    if g != want: bad += 1; print("FAIL screen", want, g, t)
print("algeria matcher:", len(C) + len(W), "cases,", bad, "failed"); sys.exit(bool(bad))
