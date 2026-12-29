#!/usr/bin/env python3
"""
Verificateur des chiffres de la demonstration AXEM IA x BTP.

Pourquoi ce fichier existe
--------------------------
La page affiche des chiffres a un dirigeant. Un chiffre affiche sans moyen de
le recontroler est une affirmation, pas une preuve. Ce script relit le HTML
livre, recalcule chaque valeur depuis les hypotheses de base, et compare au
texte reellement affiche. Il ne fait confiance a rien de ce que la page raconte.

Il verifie aussi une chose que l'oeil ne voit pas : qu'un bouton de preset
tombe bien sur la valeur qu'il annonce, compte tenu du pas du curseur.

Usage :  python3 verification_chiffres.py index.html
Sortie :  code 0 si tout concorde, 1 sinon.
"""

import math
import re
import sys
from pathlib import Path

JOURS_OUVRES = 218          # base annuelle retenue, affichee sur la page
HEURES_JOUR_ETP = 7         # 218 j x 7 h = 1 526 h pour un equivalent temps plein


# ---------------------------------------------------------------- mise en forme
def fr_nombre(x, dec):
    """Reproduit fmtNum() de la page : separateur decimal virgule."""
    return f"{x:.{dec}f}".replace(".", ",")


def fr_euros(x):
    """Reproduit fmtEur() : separateur de milliers (espace, quelle que soit sa variante)."""
    return f"{round(x):,}".replace(",", " ") + " €"


def normaliser(texte):
    """Les navigateurs ecrivent les milliers tantot avec une espace fine insecable,
    tantot avec une espace ordinaire. On compare des nombres, pas des octets."""
    if texte is None:
        return None
    for espace in ("\u202f", "\u00a0", "\u2009", "\u2007"):
        texte = texte.replace(espace, " ")
    return re.sub(r"\s+", " ", texte).strip()


def fr_entier(x):
    return f"{round(x):,}".replace(",", " ")


# ---------------------------------------------------------------- le modele
def calculer(utilisateurs, minutes_jour, cout_horaire, investissement, taux_capture):
    """Le modele complet. Une seule source de verite pour tous les chiffres."""
    heures_an = utilisateurs * (minutes_jour / 60) * JOURS_OUVRES
    valeur_brute = heures_an * cout_horaire
    valeur_captee = valeur_brute * taux_capture
    etp = heures_an / (JOURS_OUVRES * HEURES_JOUR_ETP)
    amortissement_mois = investissement / (valeur_captee / 12) if valeur_captee else float("inf")
    roi_pct = ((valeur_captee - investissement) / investissement * 100) if investissement else 0
    # minutes/jour/personne necessaires pour rembourser l'investissement en 12 mois
    seuil_min = (investissement / taux_capture) / cout_horaire / utilisateurs / JOURS_OUVRES * 60
    return {
        "heures_an": heures_an,
        "valeur_brute": valeur_brute,
        "valeur_captee": valeur_captee,
        "etp": etp,
        "amortissement_mois": amortissement_mois,
        "roi_pct": roi_pct,
        "seuil_min": seuil_min,
    }


# ---------------------------------------------------------------- lecture du HTML
def lire_curseur(html, identifiant):
    m = re.search(rf'<input[^>]*id="{identifiant}"[^>]*>', html)
    if not m:
        raise SystemExit(f"curseur introuvable dans le HTML : {identifiant}")
    balise = m.group(0)
    attr = lambda nom: float(re.search(rf'{nom}="([\d.]+)"', balise).group(1))
    return {"min": attr("min"), "max": attr("max"), "step": attr("step"), "value": attr("value")}


def lire_affichage(html, identifiant):
    m = re.search(rf'id="{identifiant}"[^>]*>(.*?)<', html, re.S)
    return m.group(1).strip() if m else None


def lire_presets(html):
    bloc = re.search(r'id="budgetPresets".*?</div>', html, re.S)
    if not bloc:
        return []
    return [(int(v), re.sub(r"\s+", " ", t).strip())
            for v, t in re.findall(r'data-invest="(\d+)"[^>]*>(.*?)</button>', bloc.group(0), re.S)]


def montant_du_libelle(libelle):
    """Extrait le montant annonce dans le texte du bouton, ex. 'Pilote BTP - 11 800 EUR'."""
    chiffres = re.findall(r"[\d\u202f\u00a0 ]{3,}", libelle)
    if not chiffres:
        return None
    return int(re.sub(r"[^\d]", "", max(chiffres, key=len)))


# ---------------------------------------------------------------- controles
def main():
    chemin = Path(sys.argv[1] if len(sys.argv) > 1 else "index.html")
    html = chemin.read_text(encoding="utf-8")
    echecs = []

    def verifier(intitule, attendu, affiche):
        attendu, affiche = normaliser(attendu), normaliser(affiche)
        ok = attendu == affiche
        print(f"  {'OK  ' if ok else 'ECHEC'}  {intitule:<34} calcule={attendu!r:<16} affiche={affiche!r}")
        if not ok:
            echecs.append(intitule)

    print(f"\nVerification de {chemin.name}\n" + "=" * 78)

    # --- 1. les valeurs par defaut affichees doivent decouler du modele
    u = lire_curseur(html, "rUsers")["value"]
    mn = lire_curseur(html, "rMin")["value"]
    ch = lire_curseur(html, "rCost")["value"]
    inv = lire_curseur(html, "rInvest")["value"]
    print(f"\n[1] Valeurs par defaut lues dans le HTML")
    print(f"    {u:.0f} personnes, {mn:.0f} min/j, {ch:.0f} EUR/h, {inv:.0f} EUR investis, 50 % captes\n")

    r = calculer(u, mn, ch, inv, 0.50)
    verifier("temps libere / an", fr_entier(r["heures_an"]) + " h", lire_affichage(html, "outHours"))
    verifier("valeur annuelle captee", fr_euros(r["valeur_captee"]), lire_affichage(html, "outValYr"))
    verifier("valeur brute theorique", fr_euros(r["valeur_brute"]), lire_affichage(html, "outBrut"))
    verifier("amortissement", fr_nombre(r["amortissement_mois"], 1) + " mois", lire_affichage(html, "outPayback"))
    verifier("seuil d'equilibre 12 mois", fr_nombre(r["seuil_min"], 1) + " min/j", lire_affichage(html, "outBreak"))
    verifier("ROI an 1", f"ROI an 1 : +{round(r['roi_pct'])} %", lire_affichage(html, "outBadge"))

    # --- 2. coherence interne : l'amortissement doit tomber sur le seuil d'equilibre
    print(f"\n[2] Coherence interne du modele")
    rembourse = u * (r["seuil_min"] / 60) * JOURS_OUVRES * ch * 0.50
    ecart = abs(rembourse - inv)
    ok = ecart < 0.01
    print(f"  {'OK  ' if ok else 'ECHEC'}  le seuil de {fr_nombre(r['seuil_min'],1)} min/j rembourse bien "
          f"{fr_euros(rembourse)} (investi : {fr_euros(inv)})")
    if not ok:
        echecs.append("coherence seuil/investissement")

    # --- 3. chaque preset doit etre atteignable par le curseur
    print(f"\n[3] Presets de budget : le bouton tombe-t-il sur le montant annonce ?")
    cur = lire_curseur(html, "rInvest")
    for valeur, libelle in lire_presets(html):
        # <input type=range> aligne la valeur sur le pas, en arrondissant 0,5 vers le haut
        reel = cur["min"] + math.floor((valeur - cur["min"]) / cur["step"] + 0.5) * cur["step"]
        reel = min(reel, cur["max"])
        annonce = montant_du_libelle(libelle)
        ok = reel == valeur and (annonce is None or annonce == valeur)
        print(f"  {'OK  ' if ok else 'ECHEC'}  {libelle:<30} demande={valeur} "
              f"obtenu={reel:.0f} (pas du curseur : {cur['step']:.0f})")
        if not ok:
            echecs.append(f"preset {libelle}")

    # --- 4. aucun chiffre ne doit etre promis comme contractuel
    print(f"\n[4] Garde-fous anti-surpromesse")
    for attendu, intitule in [("non contractuelle", "mention 'simulation non contractuelle'"),
                              ("filtre de réalisme", "mention du filtre de realisme")]:
        present = attendu in html
        print(f"  {'OK  ' if present else 'ECHEC'}  {intitule}")
        if not present:
            echecs.append(intitule)

    print("\n" + "=" * 78)
    if echecs:
        print(f"{len(echecs)} ecart(s) : " + ", ".join(echecs))
        return 1
    print("Tous les chiffres affiches decoulent du modele. Aucun ecart.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
