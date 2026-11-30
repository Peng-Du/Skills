---
name: iConfigSkill
description: This skill should be used when operating the H3C Configuration Tool (新华三配置器) web application, including login, creating quotations, adding devices, editing configurations, modifying fan/power modules, and configuring H3C UniServer R4900 G7 servers (model selection, CPU/memory/drives/RAID/riser/NIC/Titanium PSU/power cables/OS) via chrome-devtools mcp automation.
---

# iConfigSkill

## Overview

iConfigSkill enables automated operations on the H3C Configuration Tool (H3C Configuration Tool) web application through chrome-devtools mcp automation. All operations are performed by interacting with the web UI directly.

## When to Use This Skill

Use this skill when:
- Operating the H3C iConfig system via browser automation
- Creating quotations and managing devices
- Fixing "Error" status on switch configurations by modifying fan/power modules
- Configuring H3C R4900 G7 servers according to customer requirements

## References

- `references/h3c_products.md` - H3C product catalog for device type identification (switch, router, firewall, wireless AC, wireless AP, optical module, server classification)
- `references/r4900_g7.md` - R4900 G7 model codes, Details page group codes, Titanium PSU / power cable codes, reference configuration

### Login Steps
1. Navigate to `https://iconfig-cloud.h3c.com/iconfig/Index`
2. Open DevTools (F12) → Network panel
3. Use `list_network_requests` and `get_network_request` tools to analyze
4. Change language to English
5. Click the tab of H3C user
6. Wait 5s for the user to input Username and Password
7. Then click Login automatically

## Key UI Interactions

### Opening a Quotation
- Click **Quotation** link in top navigation
- Find the quotation in the list (e.g., "UK Test 8")
- Click the quotation name to open it

### Create Quotation
- Click **New** link to create a new quotation
- Enter Quotation name
- Select Country/Region, United Kindom by default
- Select **Trading Entity** (required): choose the local entity when one exists (e.g. Spain → "H3C TECHNOLOGIES SPAIN, S.L."). Otherwise choose "H3C Technologies Co., Limited(0020)".
- Select Is U.S. ECCN needed as Yes
- Save. The message "Save success" appears, along with the quote number. Then click the **2 Configuration** step link.

### Enter the Configuration
- Click **2. Configuration**

### Add a Device
- **Reference**: For device type identification, see `references/h3c_products.md`
  - If the device is a switch, router, firewall or wireless AC, click **Standard** to enter Standard config
  - If the device is an optical module or wireless AP, click **Parts** to enter Parts config
  - If the device is a server (e.g. R4900 G7), click **Standard**, then follow "Configuring a Server (R4900 G7)" below
- Search for product, in the search box beside **Easy Choose**, Enter directly, don't click **Easy Choose**
- Select the correct product from results, keep the quantity as 1 here and edit later
- Click **Add** to add to quotation
- Remember the **Product model**
- Click **OK** and then Edit the Name, Quantity and Notes immediately

### Edit the Quantity, Name and Notes
- Click **Edit** link in the device row, Operation collumn
- Modify fields in the dialog:
   - **Config name**: Change it to the **Product model**
   - **Sets**: Quantity
   - **Site**: Specific site name, if required
   - **Configuration group notes**: Notes
- Click **OK** to save

### Product Search Strategy

**Critical**: When searching for products, use product codes from `references/h3c_products.md`:
- Search by exact product model number (e.g., "SFP-XG-SX-MM850-D" not "10Ge multimode")
- If product name search fails, try searching by product code/model directly
- Always verify the product code in h3c_products.md before searching

### Fixing Error Status (Configuring Fan/Power)

When a switch, router or firewall shows "Error" status, it needs fan and power modules configured:

#### Step 1: Enter Config name, enter this configuration

Click the "Config name" to enter this configuration

#### Step 2: Enter Details Page
1. In Components tab, find the product row
2. **Critical: Click the Product Name text** (e.g., "S6530X Switch #1")
   - **Do NOT click "product detail" link** - that will not work correctly
   - Must click the number part of the Product ID, which includes the BOM, to enter the Details page
   - Use a script like this:
   ● chrome-devtools - evaluate_script (MCP)(function: "() => { const tds = document.querySelectorAll('td'); for (let td of
                                          tds) { if (td.textContent.includes('0235A4HC')) { const row =
                                         td.closest('tr'); if (row) { const expandIcon =
                                         row.querySelector('[class*=\"icon\"], [class*=\"tree\"], [class*=\"expand\"]');
                                          if (expandIcon) { expandIcon.click(); return 'clicked expand icon'; } } } }
                                         return 'not found'; }")
3. This will expand the product tree and automatically enter the Details tab

#### Step 3: Configure Fan
1. In Details page, expand **Fan Options**
2. Select **Exhaust Airflow** model (Exhaust Airflow fan)
3. Click quantity cell to show dropdown
4. **Always select the MAXIMUM quantity from the dropdown** - do not select the minimum or default value

#### Step 4: Configure Power
1. In Details page, expand **Power Options**
2. Select **cheapest AC power** model
3. Click quantity cell to show dropdown
4. **Always select the MAXIMUM quantity from the dropdown** - even if the error message says it needs only 1 minimum (e.g., if it suggests 2 for redundancy, select 2)

**Important Rule 1: Always select the maximum available quantity for both fan and power modules, regardless of what the minimum requirement states. This ensures proper redundancy and configuration correctness.**

**Important Rule 2: Always keep the quantity as 1 when select the product and modify it after click Edit**

**Important Rule 3: Always search in the box beside "Easy Choose", then ENTER, Do NOT click "Easy Choose"**

**Important Rule 4: Do NOT use the search box below the product list**

**Important Rule 5: Edit the Quantity, Name and Notes before Fixing Error Status**

#### Success Indicator
- Status changes from Error to "Correct"

### Configuring a Server (R4900 G7)

**Reference**: `references/r4900_g7.md`. It holds the model codes, the Details group codes, the Titanium PSU and power-cable codes, and a reference BOM.

#### Step 1: Choose the model (款型)
1. Pick the platform:
   - **AP**: only when the customer wants Xeon 6900P/6900E CPUs, or needs more than 86 P-cores per CPU, 12-channel memory or MRDIMM.
   - **SP**: everything else. SP is the default.
2. Pick the front form factor from the customer's wording:
   - "3.5 inch" or large HDD → **LFF**
   - "2.5 inch" or U.2 → **SFF**
   - "E3.S" or EDSFF → **E3S**
   - "FA" → **FA**
   - **If no form factor is specified, use LFF.**
3. AP models exist only as LFF and SFF. E3S and FA exist only as SP.
4. Add the model through **Standard**:
   - Search `R4900 G7` in the box beside **Easy Choose** and press Enter.
   - Tick the row with the exact BOM, e.g. `0235A51K` for SP LFF. Never pick a `WB-` (Whitebox) row.
   - Keep the quantity at 1 and click **Add**.
5. Edit the config **Name**, **Sets** and **Notes** as described in "Edit the Quantity, Name and Notes".
6. Click the config name to open it. Then go to the **Details** tab and click **Expand all**.

#### Step 2: Read the options of a group (helper script)
Rows are `tr.item_tr`, grouped by `data-menu2-code` (see the reference table). The **Pre-EOS** cell is the `td` right after `td.item_qty`. It contains `N/A` (no EOS plan) or a date.

List the options of a group in this order: **eligible** first, then **Recommended**, then by price.
```js
(code) => [...document.querySelectorAll(`tr.item_tr[data-menu2-code="${code}"]`)]
  .map(tr => { const d=(tr.querySelector('.item_desc')?.innerText||'').trim().replace(/\s+/g,' ');
    const preEos=(tr.querySelector('.item_qty')?.nextElementSibling?.innerText||'').trim();
    return { id: tr.dataset.id, desc: d.slice(0,140),
      price: parseFloat((tr.querySelector('.item_price')?.innerText||'').replace(/[^0-9.]/g,''))||null,
      qty: (tr.querySelector('.item_qty')?.innerText||'').trim(),
      preEos,
      hasEos: /\d{4}\/\d{1,2}\/\d{1,2}/.test(preEos),           // Pre-EOS has a date → do NOT select
      recommended: /Note:\s*【?Recommended/i.test(d),             // "Note: Recommended" → prefer
      unavailable: tr.classList.contains('unavailable') }; })
  .sort((a,b)=> (a.unavailable||a.hasEos)-(b.unavailable||b.hasEos)
              || b.recommended-a.recommended
              || (a.price??1e12)-(b.price??1e12))
```

**Selection priority for every component** (Important Rule 8):
1. **Never select a part whose Pre-EOS column shows a date.** Only `N/A` parts are allowed. This applies to every group, including drives, NICs, PSUs and CPUs.
2. Among the remaining parts that meet the requirement, **prefer the ones whose description contains "Note: Recommended"** (or "Note: 【Recommended】"). Take the cheapest Recommended part.
3. If no Recommended part meets the requirement, take the cheapest eligible part.
4. Avoid parts whose Note says "Limited supply", "Very limited", "Supply shortage", "No supply" or "Confirm supply ahead".
5. If a part is mandatory and every eligible option has a Pre-EOS date, stop and tell the user instead of picking one.
6. After configuring, check the Pre-EOS column of the **BOM** tab once more. That includes auto-selected parts. Report any part that has a date.
- `unavailable` rows cannot be chosen now. The `[T]...` text in their description says why. Common reasons:
  - "CPUs of the same type must be selected"
  - "Power supplies cannot be mixed"
  - "Exceeds the maximum selectable quantity"
- **To replace a selected item** (e.g. the default CPU or PSU), first set the current item's quantity to **0**. The alternatives then become available.

#### Step 3: Set a quantity
Click the row's `td.item_qty` cell. Depending on how many values are allowed, one of two editors appears:
- **Popup menu** (small ranges, e.g. 0–4): `ul#action_ul` lists only the allowed values.
  - Click the value: `document.querySelector('#action_ul a[name="2"]').click()`.
  - To close the popup without changing anything, click the current value. Escape does not close it.
- **Inline input** (large ranges, e.g. memory 0–16, PCIe NICs): no `#action_ul` appears. `document.activeElement` becomes `INPUT.autocomplete_input` with the value selected.
  - Type the number with `type_text` and submitKey `Enter`, e.g. `type_text("16", submitKey="Enter")`.

After either editor, wait 2–3 s for the rule engine to recalculate, then re-read the row and its group.

To list the remaining problems, collect every `[T]...` text on the page. Ignore these informational lines:
- the power figure ("maximum stable operating power")
- the cable hint ("does not include a power cable")
- Japan/Mexico voltage
- "cannot select this module" / "Exceeds the maximum" on unavailable rows

#### Step 4: Configure key components
Follow the customer's requirement for each item. Where the customer gives no detail, apply the selection priority from Step 2 (Important Rule 8):
- no Pre-EOS date
- then "Note: Recommended"
- then the cheapest
- **CPU** (`ProcessorSlots`):
  - Use the cheapest CPU that meets the requested cores/frequency. Both CPUs must be the same model.
  - The default quantity is 2 unless the customer asks for 1.
- **Memory** (`MemorySlots`):
  - Reach the requested total capacity with the cheapest per-GB **Recommended** DIMM that has no Pre-EOS date. Example: `0231AP69` 128GB DDR5-6400, Recommended.
  - Use a balanced DIMM count (equal per CPU, e.g. 8/16/32 for 2 CPUs).
  - Avoid rows whose Note says "Limited supply".
- **Drives**:
  - First select the backplane (`FrontDriveCages`) that matches the drive type and count. SATA/SAS-only backplanes are cheaper than UniBay/NVMe ones.
    - On LFF, the cheapest is `0231AK7A` (8LFF SATA/SAS, $82).
  - Then select the drives in the matching `HardDrive*` group.
    - On **LFF**, SATA/SAS SSDs and HDDs are the **3.5in "UCC"** versions in `HardDrive2` (HDD) and `HardDrive4` (SSD). The 2.5in "UCS" groups are unavailable.
  - Boot drives: use 2× small SSDs, or M.2 (`M2Disk` + `M2Riser`) if the customer asks for M.2.
  - Drives often carry a Pre-EOS date. Do not choose `0231AN02` 480GB 3.5in, which has Pre-EOS 2026/03/03. Re-check the Pre-EOS cell of each drive candidate.
- **Storage controller** (`RaidCardPCIe` / `RaidCardMezz`):
  - **A controller is mandatory** whenever non-NVMe drives are selected.
  - If no RAID is needed, use the cheapest HBA.
  - If RAID is needed, use the cheapest RAID card that has enough ports. A cache RAID card needs the matching **Supercapacitor** (`BatterySlots`).
  - Verified on SP LFF + RHEL 9.4: use **`0231A8ND` H460-B1 PCIe HBA** ($355). It needs one riser slot.
    - Mezz H460 `0231AT42` → error "structural interference with motherboard J37".
    - Mezz `0231AP6L` (16 SATA) → OS-check **error** "parts and OS are untested: 0231AP6L-94ENTHAT".
- **Riser** (`Riser1Slot`/`Riser2Slot`/`Riser3Slot`):
  - Add only as many risers as the PCIe cards (NIC/HBA/GPU) need. Start with Riser1, then Riser2, then Riser3.
  - Cheapest for 2–3 cards: `0231AJQ9` ($74, 3 slots).
  - **The matching `Riser*Check` spec row must be set**, otherwise there is an error. For 0231AJQ9 in Riser1, set `AJQ9CHK4` = 1 (X16X8X8).
- **Network cards**: both **OCP** (`FlexOCPCard`) and **PCIe** (`FlexNetCard`) are allowed.
  - Meet the requested ports and speed with the cheapest combination. The G7 has **2 OCP slots**, which do not use riser slots.
  - Example (verified): 2× 2-port 25G + 2× 4-port 1G. The cheapest combination is:
    - OCP 25G `0231AEBW` ×2 ($237 each)
    - PCIe 1G `0231A8K1` ×2 ($133 each)
    - 1× Riser1 `0231AJQ9`
  - Add transceivers (`NetOpticalOption`) only when the customer asks for optics. Use the same count as the fiber ports.
- **PSU** (`PSUSlots`, "Power Supplies (Without Chinese Power Cable)"):
  - **Must be Titanium.** Choose the cheapest Titanium PSU whose wattage is at least both of these:
    - the "[T]The selected overall system's maximum stable operating power is: XW" figure shown in that group
    - the wattage the customer asked for
  - Normally this is `0231ANVG` 1600W Titanium. There is **no 1300W Titanium**: a request for "1300W" gets 1600W Titanium. Tell the user about this substitution.
  - If another PSU is already selected, set it to 0 first. A fresh config has no PSU selected.
  - **Select the MAXIMUM quantity** (normally 2).
- **Power Cables** (`PSUCables`):
  - Use **EU by default**: `04041056` (CEE7 → C13) for PSU ≤ 2000W, or `0404A061` (CEE7 → C19) for PSU > 2000W.
  - The cable quantity equals the PSU quantity.
  - UK configurations: UK cord handling is TODO. Leave it for now.
- **OSALL**: set **`OSCHECKX` (OSCheck) = 1** and **`94ENTHAT` (Red Hat Enterprise Linux 9.4) = 1** by default.
  - The OS check is enforced. Any part not tested with the OS gives an **Error**: "[T]On the GNR-SP platform, the following parts and OS are untested: <BOM>-94ENTHAT".
  - Fix it by replacing that part with the next-cheapest tested alternative. Keep 94ENTHAT.
- **Fans** (`FanSlots`): **4× `0231AP65`** (8038 generic) are mandatory ("Four fans must be selected"). A fresh config does **not** select them.
- **Slide rails** (`AccesOptions`): **mandatory for overseas orders**. Use `0231AKEB` G6 2U/1U Ball Bearing Rail Kit ×1 ($74).
- Heat sinks, OCP air baffles, BMC, iFIST and internal cables are auto-selected.
- Keep the parameter rows at their defaults unless the customer asks otherwise:
  - `PSUSMODE`=0
  - `VOLTACHK`
  - `MBNVMERE`/`MININVME`/`MBNVMEMX`=0
  - `CUSTNEED`=1

#### Step 5: Verify and save
1. Tick **Only show error items** and check that there are no remaining errors.
2. Open the **BOM** tab and check the list against the customer's requirement.
3. Click **Save** (top right), then click **Back**.
4. Check that the config status is **Correct** in the quotation list.
   - If it shows **Error**, click **Error Message** in that row to read the exact rule.
   - OS-check errors are only reported here; they do not appear as a red row on the Details page.
   - Fix the problem, Save again and re-check.

**Important Rule 6: For servers, select the cheapest option that satisfies the requirement, subject to Rule 8. Exceptions: the PSU must be Titanium at the maximum quantity, and power cables are EU by default.**

**Important Rule 8: Never select a part whose Pre-EOS column shows a date (only `N/A` is allowed). Among eligible parts, prefer those with "Note: Recommended" in the description. Use price only as the tie-breaker among Recommended parts, or when no Recommended part fits.**

**Important Rule 7: Never select WB-/Whitebox models or China-only parts (GB plug cords, `PSUWithCableSlots`, "Domestic Version" drives) for international quotations.**

### Key Navigation Finding

**Entering Product Details Page**: When in the Components tab, to enter the Details page for a product:
- Click directly on the **product name text**, usually with #1 (e.g., "S6530X Switch #1")
- Do NOT click "product detail" - this does not work as expected
- The page will navigate to `#extended_overview_menu` and display the Details tab with expanded options (Fan Options, Power Options, etc.)

### Troubleshooting

**Problem: Clicking Product ID opens a new tab instead of expanding details**
- Solution: Right-click on the product row → select **Drill down** → **Details**

**Problem: Element ref IDs become stale during navigation**
- Solution: Take a fresh snapshot before each major interaction to get current ref IDs

**Problem: Product search returns no results**
- Solution: Use exact product model codes from `references/h3c_products.md`, not descriptive names