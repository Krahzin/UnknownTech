# Owner guide

Everything below is done in a browser. No software to install, no code to write.

There is one rule that matters: **never change an existing product ID**
(the short lowercase code like `rtx-4070-super`). The cart uses those IDs to know
what a customer added. If an ID changes, old carts drop that item.

---

## 1. Signing in

1. Ask Krahzin to add your GitHub account as a collaborator on the
   `UnknownTech` repository, and accept the email invitation.
2. Go to **https://app.pagescms.org** and sign in with GitHub.
3. Pick the `UnknownTech` repository. You will see three sections:
   **Products**, **Categories**, **Shop details**.

Changes are saved as commits to the `main` branch. GitHub Pages rebuilds the
site automatically — usually live within one to two minutes.

---

## 2. Adding a product

Open **Products → Products → Add item**.

| Field | What to put |
| --- | --- |
| **Unique ID** | Short lowercase code, hyphens instead of spaces: `rtx-5070`, `logitech-g502x`. Must be unique. |
| **Name (English)** | Full product name as customers should read it. |
| **Name (Arabic)** | Same name in Arabic. Optional but recommended. |
| **Brand** | `NVIDIA`, `AMD`, `ASUS`, `Logitech`, … |
| **Category** | Pick from the list. This decides where it appears and which fallback picture is used. |
| **Price (USD)** | A number only: `649`, not `$649` and not `649.00 USD`. |
| **Was price** | Only fill this if it is discounted. The site then shows the old price crossed out and a −% badge. Otherwise leave blank. |
| **Availability** | `In stock`, `Pre-order` or `Sold out`. Sold-out items can be viewed but not added to the cart. |
| **Badge** | Optional one-word tag such as `Popular` or `New`. Leave blank for none. |
| **Show on homepage** | Tick to include it in the “Picked for performance” row. |
| **Photos** | Upload one or more. The first is used on cards and in the cart. |
| **Colours** | Optional. Only for items that come in more than one colour — see below. |
| **Short description (English)** | One line, shown under the name. Example: `12GB GDDR6X · DLSS 3 · 1440p high refresh`. |
| **Short description (Arabic)** | Same line in Arabic. |
| **Specifications** | Add rows of Label / Value, e.g. `Memory` → `12 GB GDDR6X`. Shown in quick view; for prebuilts they also show on the card. |

### Photos

- JPG or PNG is fine; WebP is better. Roughly **900 × 675 px**, under **250 KB**.
- Product shots look best on a plain background.
- If you do not upload a photo, the site shows a dark placeholder for that
  category — the shop still looks intentional, so it is fine to add items first
  and photos later.
- Uploaded files are stored in `assets/img/products/`.

### Colours (mice, keyboards, headsets, cases…)

Add a **Colours** row for every colour the item comes in. Each row has:

| Field | What to put |
| --- | --- |
| **Colour ID** | Short lowercase code: `black`, `white`, `red`. Never change an ID once the item is live — carts refer to it. |
| **Name (English / Arabic)** | What the customer reads, e.g. `Black` / `أسود`. |
| **Swatch colour** | The hex code for the round colour dot, e.g. `#1b1e28`. |
| **Photo for this colour** | Optional, but recommended. Selecting that colour swaps the product picture to this photo. |

On the site, the available colours appear as small dots on the product card and
as larger swatches in **Quick view**. Clicking one changes the picture and the
chosen colour is included in the WhatsApp order, e.g.
`1× Logitech G Pro X Superlight 2 · Black — $149`. The same product in two
colours becomes two separate lines in the cart, each with its own quantity.

Leave **Colours** empty for products that have no colour choice (CPUs, GPUs,
storage, prebuilts). Add the colours first and the per-colour photos later —
the swatches still work without them.

### Prebuilts

A prebuilt is a normal product with **Category = Prebuilt PCs**. It automatically
appears on the *Prebuilts* page and in the cart like everything else. Fill the
specifications with the parts list (`CPU`, `GPU`, `RAM`, `Storage`, `PSU`) —
customers compare those rows.

---

## 3. Changing availability and prices

Open the product, change **Availability**, **Price** or **Was price**, save.
That is the whole update. To temporarily hide something, set it to **Sold out**
rather than deleting it — deleting loses the item's history and any link to it.

---

## 4. Shop details

**Shop details** controls the phone number, WhatsApp number, email, location and
opening hours that appear across the site and in the footer.

- **WhatsApp number**: digits only, country code first, no `+` and no spaces.
  For `+961 81 234 110` write `96181234110`. This is the number every order is
  sent to, so double-check it after editing.
- Phone display is what customers see; it can keep the `+` and spaces.

### Homepage headline

The same **Shop details** entry also holds the three big text blocks at the top
of the homepage:

| Field | Where it appears |
| --- | --- |
| **Hero headline — line 1** | First line of the large heading (`Serious hardware.`) |
| **Hero headline — line 2** | Second line of the large heading (`Straight answers.`) |
| **Hero paragraph** | The paragraph underneath, about what you stock and where you deliver. |

Change these whenever you want to announce a sale, an event or a new shipment —
no coding needed. Fill in both the English and Arabic versions. If you leave a
field **blank**, the site falls back to the original wording, so you can safely
clear one line without breaking the page.

---

## 5. Categories

The category list rarely needs changing. You can rename a category (English and
Arabic) or change whether it appears on the homepage. **Do not rename the ID** —
products point at it.

### Adding a new category (so it works in Pages CMS too)

Do this in two steps, in this order:

1. In **Categories**, add the category and **Save**. Pick a clear, permanent
   **ID** (lowercase, hyphens, e.g. `openbox-used`) — products will point at it.
2. Open `.pages.yml` in the repo and add the same ID to the product
   **Category** dropdown list (`content -> products -> fields -> items -> category -> options -> values`),
   for example:
   `- { value: openbox-used, label: OpenBox / Used }`
   Commit and push that change.

Step 2 is required because the product Category picker is a fixed list in
`.pages.yml`. Until the new ID is added there, Pages CMS can't assign products
to that category (so the category will show 0 items on the site). After step 2
deploys, edit the products and set their Category to the new one.

The icon should be chosen from the provided list.

---

## 6. What customers see

1. They browse, search or filter, and add items to the cart.
2. The cart shows prices recalculated from the live catalog.
3. They optionally enter name, city and a note.
4. **Order on WhatsApp** opens a chat with you, pre-filled with the item list,
   quantities, total and their details.
5. You confirm stock, delivery cost and payment (cash, Whish or bank transfer)
   in the chat.

Nothing is charged on the site and no customer information is stored on it.

---

## 7. If something looks wrong

- **A change is not live yet:** wait two minutes, then refresh with Ctrl+F5.
  Check the repository's *Actions* tab for a failed Pages build.
- **An item shows the wrong picture:** the first photo in its *Photos* list is
  the one used. Reorder or remove it.
- **A price looks wrong in an old cart:** carts re-read prices from the catalog,
  so the latest saved price always wins.
- **Something is broken and you are not sure why:** do not keep editing. Tell
  Krahzin what you changed and when.

---

## ملاحظة بالعربية

كل التعديلات تتم من المتصفح عبر **app.pagescms.org** بعد قبول دعوة التعاون على
GitHub. أضف المنتجات من قسم **Products**، وغيّر الأسعار أو حالة التوفر من نفس
المكان. لا تغيّر **Unique ID** لمنتج موجود. الصور تُرفع من حقل **Photos**، وأول
صورة هي التي تظهر على البطاقة. رقم الواتساب في **Shop details** يُكتب أرقاماً فقط
مع رمز الدولة وبدون علامة `+`، مثال: `96181234110`. بعد الحفظ يظهر التحديث على
الموقع خلال دقيقة إلى دقيقتين.
