# CPGHS TORCH-ID v4: Auto-Triggered Dual-Factor Time-In/Out (Philippine Standard Time)
**Carlos P. Garcia High School — Quezon City (Est. 1972)**

## New in v4
1. **Automatic Time-In & Time-Out Trigger:** Once **both** the Faculty QR Badge and live Face Scan match (`distance < 0.52`), the system automatically logs attendance without requiring a manual button tap.
2. **Philippine Standard Time (`Asia/Manila`) 12-Hour Format:** All clocks, timestamps, and DTR entries strictly use 12-hour `hh:mm AM/PM` in Philippine Standard Time.
3. **Strict A.M. Time-In / P.M. Time-Out Window:**
   - **12:00 AM – 11:59 AM PST:** Only **Time-In (`AM_ARRIVAL`)** is triggered/allowed.
   - **12:00 PM – 11:59 PM PST:** Only **Time-Out (`PM_DEPARTURE`)** is triggered/allowed.
