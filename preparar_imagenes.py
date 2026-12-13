import json
import re
import unicodedata

# Precios sugeridos por número de referencia (#1 a #361) según catálogo 2026
PRECIOS_POR_NUMERO = {
    1: 155000, 2: 155000, 3: 165000, 4: 160000, 5: 170000, 6: 170000, 7: 150000, 8: 160000, 9: 160000, 10: 160000,
    11: 165000, 12: 160000, 13: 160000, 14: 160000, 15: 165000, 16: 165000, 17: 160000, 18: 165000, 19: 165000, 20: 160000,
    21: 165000, 22: 165000, 23: 165000, 24: 165000, 25: 165000, 26: 155000, 27: 155000, 28: 150000, 29: 150000, 30: 155000,
    31: 160000, 32: 155000, 33: 150000, 34: 150000, 35: 160000, 36: 165000, 37: 155000, 38: 160000, 39: 170000, 40: 170000,
    41: 170000, 42: 170000, 43: 165000, 44: 160000, 45: 165000, 46: 160000, 47: 155000, 48: 160000, 49: 155000, 50: 155000,
    51: 155000, 52: 160000, 53: 155000, 54: 160000, 55: 165000, 56: 160000, 57: 165000, 58: 165000, 59: 165000, 60: 165000,
    61: 165000, 62: 165000, 63: 165000, 64: 165000, 65: 165000, 66: 165000, 67: 160000, 68: 150000, 69: 150000, 70: 155000,
    71: 155000, 72: 155000, 73: 150000, 74: 170000, 75: 170000, 76: 170000, 77: 150000, 78: 150000, 79: 165000, 80: 165000,
    81: 160000, 82: 165000, 83: 165000, 84: 150000, 85: 150000, 86: 165000, 87: 165000, 88: 165000, 89: 165000, 90: 160000,
    91: 150000, 92: 165000, 93: 165000, 94: 165000, 95: 165000, 96: 165000, 97: 165000, 98: 165000, 99: 165000, 100: 165000,
    101: 165000, 102: 165000, 103: 165000, 104: 165000, 105: 160000, 106: 160000, 107: 160000, 108: 165000, 109: 165000, 110: 165000,
    111: 155000, 112: 150000, 113: 150000, 114: 165000, 115: 160000, 116: 170000, 117: 170000, 118: 170000, 119: 165000, 120: 165000,
    121: 165000, 122: 165000, 123: 165000, 124: 165000, 125: 170000, 126: 155000, 127: 170000, 128: 155000, 129: 150000, 130: 155000,
    131: 150000, 132: 150000, 133: 165000, 134: 160000, 135: 165000, 136: 165000, 137: 165000, 138: 170000, 139: 160000, 140: 160000,
    141: 160000, 142: 160000, 143: 155000, 144: 165000, 145: 160000, 146: 165000, 147: 165000, 148: 165000, 149: 160000, 150: 165000,
    151: 165000, 152: 160000, 153: 165000, 154: 165000, 155: 160000, 156: 165000, 157: 165000, 158: 160000, 159: 165000, 160: 165000,
    161: 165000, 162: 165000, 163: 165000, 164: 165000, 165: 165000, 166: 155000, 167: 160000, 168: 160000, 169: 160000, 170: 165000,
    171: 165000, 172: 165000, 173: 165000, 174: 165000, 175: 165000, 176: 165000, 177: 165000, 178: 165000, 179: 165000, 180: 165000,
    181: 170000, 182: 165000, 183: 165000, 184: 165000, 185: 160000, 186: 165000, 187: 165000, 188: 165000, 189: 165000, 190: 165000,
    191: 165000, 192: 165000, 193: 150000, 194: 150000, 195: 150000, 196: 150000, 197: 155000, 198: 165000, 199: 155000, 200: 165000,
    201: 150000, 202: 150000, 203: 150000, 204: 150000, 205: 160000, 206: 155000, 207: 160000, 208: 165000, 209: 165000, 210: 165000,
    211: 155000, 212: 165000, 213: 165000, 214: 165000, 215: 165000, 216: 165000, 217: 155000, 218: 150000, 219: 155000, 220: 155000,
    221: 160000, 222: 155000, 223: 170000, 224: 170000, 225: 170000, 226: 165000, 227: 165000, 228: 165000, 229: 165000, 230: 165000,
    231: 160000, 232: 165000, 233: 160000, 234: 165000, 235: 160000, 236: 165000, 237: 155000, 238: 165000, 239: 165000, 240: 165000,
    241: 165000, 242: 165000, 243: 160000, 244: 165000, 245: 160000, 246: 155000, 247: 165000, 248: 165000, 249: 160000, 250: 160000,
    251: 165000, 252: 165000, 253: 155000, 254: 160000, 255: 160000, 256: 160000, 257: 165000, 258: 165000, 259: 160000, 260: 165000,
    261: 160000, 262: 165000, 263: 160000, 264: 165000, 265: 165000, 266: 165000, 267: 170000, 268: 170000, 269: 170000, 270: 160000,
    271: 160000, 272: 160000, 273: 165000, 274: 165000, 275: 165000, 276: 165000, 277: 165000, 278: 165000, 279: 160000, 280: 170000,
    281: 165000, 282: 160000, 283: 165000, 284: 170000, 285: 155000, 286: 165000, 287: 160000, 288: 165000, 289: 165000, 290: 165000,
    291: 165000, 292: 165000, 293: 165000, 294: 160000, 295: 155000, 296: 165000, 297: 165000, 298: 160000, 299: 160000, 300: 165000,
    301: 165000, 302: 165000, 303: 160000, 304: 160000, 305: 165000, 306: 165000, 307: 160000, 308: 165000, 309: 160000, 310: 165000,
    311: 160000, 312: 165000, 313: 165000, 314: 160000, 315: 165000, 316: 165000, 317: 165000, 318: 165000, 319: 165000, 320: 160000,
    321: 165000, 322: 165000, 323: 165000, 324: 165000, 325: 165000, 326: 160000, 327: 160000, 328: 165000, 329: 160000, 330: 160000,
    331: 160000, 332: 160000, 333: 160000, 334: 160000, 335: 160000, 336: 165000, 337: 160000, 338: 165000, 339: 165000, 340: 165000,
    341: 160000, 342: 160000, 343: 170000, 344: 170000, 345: 170000, 346: 170000, 347: 170000, 348: 165000, 349: 165000, 350: 165000,
    351: 165000, 352: 165000, 353: 160000, 354: 160000, 355: 165000, 356: 165000, 357: 160000, 358: 165000, 359: 165000, 360: 165000,
    361: 165000,
}


def normalizar(texto):
    if not texto:
        return ""
    texto = str(texto).lower()
    return "".join(
        c for c in unicodedata.normalize("NFD", texto)
        if unicodedata.category(c) != "Mn"
    )


def extraer_numero_id(valor_id, indice_fallback):
    m = re.search(r"\d+", str(valor_id or ""))
    if m:
        return int(m.group(0))
    return indice_fallback


def clasificar_perfume(p):
    texto = normalizar(f"{p.get('notes', '')} {p.get('description', '')} {p.get('name', '')}")

    if any(k in texto for k in ["vainilla", "caramelo", "haba tonka", "praline", "miel", "azucar", "dulce", "cacao", "chocolate"]):
        familia = "Dulces"
    elif any(k in texto for k in ["oud", "madera", "cedro", "sandalo", "vetiver", "pachuli", "musgo", "amaderad"]):
        familia = "Amaderados"
    elif any(k in texto for k in ["cuero", "tabaco", "gamuza", "ahumad", "incienso"]):
        familia = "Cuero y Tabaco"
    elif any(k in texto for k in ["canela", "pimienta", "cardamomo", "nuez moscada", "azafran", "jengibre", "especiad"]):
        familia = "Especiados"
    elif any(k in texto for k in ["rosa", "jazmin", "neroli", "azahar", "lavanda", "iris", "violeta", "peonia", "tuberosa", "floral"]):
        familia = "Florales"
    elif any(k in texto for k in ["manzana", "pina", "piña", "durazno", "frambuesa", "cereza", "pera", "mango", "frutal", "fresa"]):
        familia = "Frutales"
    else:
        familia = "Frescos y Cítricos"

    puntaje_invierno = sum(1 for k in [
        "vainilla", "ambar", "oud", "cuero", "tabaco", "canela", "haba tonka",
        "caramelo", "incienso", "resina", "benjui", "cacao", "cafe", "cardamomo", "azafran", "dulce", "intenso"
    ] if k in texto)

    puntaje_verano = sum(1 for k in [
        "bergamota", "limon", "mandarina", "toronja", "pomelo", "naranja", "lima",
        "acuatico", "marino", "agua", "menta", "albahaca", "te verde", "fresco", "citrico", "pepino", "neroli"
    ] if k in texto)

    puntaje_primavera = sum(1 for k in [
        "rosa", "jazmin", "peonia", "flor", "lavanda", "manzana", "pera", "durazno", "verde", "iris"
    ] if k in texto)

    if puntaje_invierno >= puntaje_verano and puntaje_invierno >= puntaje_primavera and puntaje_invierno > 0:
        clima = "Invierno"
    elif puntaje_verano >= puntaje_invierno and puntaje_verano >= puntaje_primavera and puntaje_verano > 0:
        clima = "Verano"
    elif puntaje_primavera > 0:
        clima = "Primavera"
    else:
        clima = "Otoño"

    if any(k in texto for k in ["oud", "cuero", "tabaco", "incienso", "azafran", "intenso", "nocturn", "seductor"]):
        ocasion = "Noche y Fiesta"
    elif any(k in texto for k in ["vainilla", "ambar", "rosa", "cereza", "caramelo", "cacao", "dulce", "haba tonka"]):
        ocasion = "Citas y Ocasiones Especiales"
    elif any(k in texto for k in ["acuatico", "marino", "menta", "limon", "toronja", "pomelo", "deport", "fresco"]):
        ocasion = "Playa y Uso Diario"
    else:
        ocasion = "Día y Oficina"

    return clima, ocasion, familia


with open("data/fragrances.json", "r", encoding="utf-8") as f:
    perfumes = json.load(f)

actualizados = 0
for idx, p in enumerate(perfumes, start=1):
    num_ref = extraer_numero_id(p.get("id"), idx)
    if num_ref in PRECIOS_POR_NUMERO:
        p["price"] = PRECIOS_POR_NUMERO[num_ref]
        actualizados += 1

    p["image"] = f"./images/perfumes/{p['id']}.jpg"
    p["imageDescription"] = (
        f"Frasco de {p['name']} de {p['brand']} ({p['line']}), "
        f"fragancia {p['gender'].lower()} con notas de {p['notes']}."
    )
    clima, ocasion, familia = clasificar_perfume(p)
    p["clima"] = clima
    p["ocasion"] = ocasion
    p["familia"] = familia

with open("data/fragrances_con_imagenes.json", "w", encoding="utf-8") as f:
    json.dump(perfumes, f, ensure_ascii=False, indent=2)

with open("data/fragrances.json", "w", encoding="utf-8") as f:
    json.dump(perfumes, f, ensure_ascii=False, indent=2)

print(f"Listo: {actualizados} de {len(perfumes)} perfumes actualizados con los precios del catálogo 2026.")