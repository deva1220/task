# Test cases

| ID | Test | Steps | Expected result | Actual result | Status |
|----|------|-------|-----------------|---------------|--------|
| TC01 | All providers load | Start server and open page | 10 cards show | 10 cards shown | Pass |
| TC02 | Search by name | Type "clean" | Only CleanNest shows |  Only CleanNest shown | Pass |
| TC03 | Category filter | Select "Plumber" | QuickFix Plumbing and FlowRight show | QuickFix Plumbing and FlowRight shown | Pass |
| TC04 | Search and filter together | Select "Plumber", type "quick" | Only QuickFix Plumbing shows | Only QuickFix Plumbing shown | Pass |
| TC05 | No match | Select "All", type "xyz" | "No providers found" shows | "No providers found" shown, no cards | Pass |

# Bug report

**ID:** BUG01
**Title:** Page shows "No providers found" when the API is down
**Environment:** Google Chrome 159.0.8154.113 (64-bit), Windows 10 Home
**Steps:**
1. Stop the API server
2. Refresh the page

**Expected:** An error message saying providers could not be loaded
**Actual:** "Total providers: 0" and "No providers found"
**Severity:** Medium
**Fix:** Added error handling to the fetch call
**Retest:** The page now shows "Could not load providers. Is the server running?"
**Status:** Fixed