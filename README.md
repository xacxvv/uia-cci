# ДХИС • Цагдаагийн сургууль — Кибер гэмт хэрэг судлал (UIA-CCI)

**NTAG215 NFC таг** дээр бичиж, албаны үнэмлэхний хавтсанд байршуулах **19 сонсогчийн** дижитал үнэмлэх, гээгдсэн үнэмлэх буцаах систем, шуурхай холбоос болон анхны **CTF сорилт** бүхий GitHub Pages веб төсөл.

> **Яагаад домайнд `319` тоо байхгүй вэ?**
> Сонсогчид дамжаа ахих тусам **`319 → 329 → 339 → 349`** гэж дугаар нь өөрчлөгддөг. Харин NFC таг дээрх **`https://xacxvv.github.io/uia-cci/01` – `/19`** хаяг нь **4 жил төгстөлөө огт өөрчлөгдөхгүй!**

> **Анхааруулга (OPSEC):** Энэ репо **нээлттэй (Public)** тул регистрийн дугаар, гэрийн хаяг, албаны дотоод дугаар, хувийн/гэр бүлийн утасны дугаар болон бодит нууц үгийг **хэзээ ч бүү оруулаарай.**

---

## Жил бүр дамжаа ахих үед (1 минутын шинэчлэл)

[`data/cadets.json`](data/cadets.json) файл доторх ганц тоог л өөрчилнө:

```json
"currentYear": 1,
"cohortByYear": {
  "1": "319",
  "2": "329",
  "3": "339",
  "4": "349"
}
```

* **`currentYear: 1`** → бүх 19 карт **`319-01` – `319-19`** (1-р дамжаа)
* **`currentYear: 2`** → бүх 19 карт **`329-01` – `329-19`** (2-р дамжаа)
* **`currentYear: 3`** → бүх 19 карт **`339-01` – `339-19`** (3-р дамжаа)
* **`currentYear: 4`** → бүх 19 карт **`349-01` – `349-19`** (4-р дамжаа)

Өөрчилснийхөө дараа `python3 scripts/build_nfc_pages.py` ажиллуулаад commit/push хийнэ — **физик NFC тагнуудыг дахин бичих шаардлагагүй!**

---

## 1. Бодит мэдээллээ оруулах

1. [`data/cadets.json`](data/cadets.json) дотор:
   * `classInfo.isDemo` утгыг **`false`** болгоно.
   * `advisor`, `dutyOfficer`, `quickLinks` мэдээллээ солино.
   * `cadets` хэсгийн 19 сонсогчийн нэр, үүрэг, уриа, GitHub/TryHackMe профайлыг оруулна.
2. Дараа нь:

```bash
python3 scripts/build_nfc_pages.py
```

---

## 2. GitHub Pages асаах

1. GitHub репо → **Settings → Pages**
2. **Build and deployment → Source:** `Deploy from a branch` → Branch **`main`**, Folder **`/ (root)`** → **Save**.
3. Сайт:
   * Ангийн 19 карт: `https://xacxvv.github.io/uia-cci/`
   * Жишээ сонсогч #01: `https://xacxvv.github.io/uia-cci/01`

---

## 3. NTAG215 NFC таг дээр бичих

1. Гар утсандаа **NFC Tools** суулгана.
2. **Write → Add a record → URL / URI** дээр `nfc-urls.csv` доторх **`Permanent_NFC_URL`** хаягийг (`https://xacxvv.github.io/uia-cci/01` ... `/19`) бичнэ.
3. **Other → Set password** хийж дарж бичихээс хамгаална (*permanent lock битгий хийгээрэй*).
4. Үнэмлэхний хавтасны **төмөр тэмдэг, соронз, банкны картнаас хол** буланд наана уу.

---

## 4. Мини CTF хариу (Зөвхөн багшид!)

1. **Base64:** `Q0NJe1dFTENPTUVfQ0FERVR9` → `CCI{WELCOME_CADET}`
2. **Hex:** `43 43 49 7B ...` → `CCI{0PS3C_F1R5T}`
3. **View Source (`index.html` comment / meta tag):** `CCI{1NSP3CT_TH3_S0URC3}`
