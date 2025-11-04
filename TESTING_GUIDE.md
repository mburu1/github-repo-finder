# 🧪 Testing Guide - GitHub Repository Finder

This guide will help you test all features of the GitHub Repository Finder application.

## ✅ Pre-Testing Checklist

- [ ] Open `index.html` in a modern web browser
- [ ] Open browser Developer Tools (F12) to monitor console and network activity
- [ ] Ensure you have an active internet connection

## 🎯 Test Cases

### Test 1: Initial Load (Empty State)
**Expected Behavior:**
- ✅ Page loads with purple gradient background
- ✅ Title: "🔍 GitHub Repository Finder" is visible
- ✅ Language dropdown shows "-- Choose a language --"
- ✅ "Find Repository" button is **disabled** (grayed out)
- ✅ Empty state is displayed with 📂 icon
- ✅ Message: "Select a programming language and click 'Find Repository' to get started!"

**Steps:**
1. Open the application
2. Verify all elements are visible
3. Try clicking the disabled button (should not work)

---

### Test 2: Language Dropdown Population
**Expected Behavior:**
- ✅ Dropdown contains 50+ programming languages
- ✅ Languages are sorted and readable
- ✅ Includes popular languages: JavaScript, Python, Java, TypeScript, etc.

**Steps:**
1. Click on the language dropdown
2. Scroll through the list
3. Verify languages are loaded from the external JSON

**Check Console:**
```javascript
// Should see no errors related to language loading
```

---

### Test 3: Language Selection
**Expected Behavior:**
- ✅ Selecting a language enables the "Find Repository" button
- ✅ Button changes from gray to purple gradient
- ✅ Button becomes clickable with hover effect

**Steps:**
1. Select "JavaScript" from dropdown
2. Observe button becomes enabled
3. Hover over button (should lift slightly)
4. Change to "Python" (button stays enabled)
5. Change back to "-- Choose a language --" (button becomes disabled again)

---

### Test 4: Loading State
**Expected Behavior:**
- ✅ Empty state disappears
- ✅ Loading spinner appears
- ✅ Message: "Searching for repositories..."
- ✅ Spinner rotates continuously
- ✅ No other states are visible

**Steps:**
1. Select "JavaScript"
2. Click "Find Repository"
3. Observe loading state (may be quick if API is fast)

**Check Network Tab:**
- Should see request to `api.github.com/search/repositories`

---

### Test 5: Success State - Repository Display
**Expected Behavior:**
- ✅ Loading state disappears
- ✅ Repository card appears with animation
- ✅ Repository name is displayed as a heading
- ✅ "View on GitHub →" link is present and clickable
- ✅ Description is shown (or "No description available")
- ✅ Statistics are displayed:
  - ⭐ Stars: [number]
  - 🍴 Forks: [number]
  - 🐛 Open Issues: [number]
- ✅ Language badge shows selected language
- ✅ "Updated: [time]" shows relative time
- ✅ "🔄 Find Another Repository" button appears

**Steps:**
1. Select "Python"
2. Click "Find Repository"
3. Wait for repository to load
4. Verify all information is displayed correctly
5. Click "View on GitHub →" link (should open in new tab)

**Verify Data:**
- Numbers should be formatted with commas (e.g., "1,234" not "1234")
- Date should be relative (e.g., "2 days ago", "3 weeks ago")

---

### Test 6: Refresh Functionality
**Expected Behavior:**
- ✅ Clicking "Find Another Repository" shows loading state
- ✅ A different repository is fetched
- ✅ New repository information replaces old information
- ✅ Can refresh multiple times

**Steps:**
1. After successfully loading a repository
2. Click "🔄 Find Another Repository"
3. Observe loading state
4. New repository appears
5. Repeat 3-5 times to verify randomness

**Expected:**
- Should see different repositories each time (usually)
- Occasionally may show same repo (random selection)

---

### Test 7: Different Programming Languages
**Expected Behavior:**
- ✅ Each language returns relevant repositories
- ✅ Language badge matches selected language
- ✅ Repositories are actually in that language

**Steps:**
1. Test with "JavaScript" - verify JS repos
2. Test with "Python" - verify Python repos
3. Test with "Rust" - verify Rust repos
4. Test with "Go" - verify Go repos
5. Test with "TypeScript" - verify TS repos

---

### Test 8: Error Handling - No Results
**Expected Behavior:**
- ✅ Error state appears
- ✅ Shows ⚠️ icon
- ✅ Error message explains the issue
- ✅ "Try Again" button is present

**Steps:**
1. Select an obscure language (if available)
2. If no error occurs naturally, this is good!

**Note:** This is hard to test naturally as GitHub has repos for most languages.

---

### Test 9: Error Handling - Network Error
**Expected Behavior:**
- ✅ Error state appears
- ✅ Appropriate error message
- ✅ "Try Again" button works

**Steps to Simulate:**
1. Open Developer Tools → Network Tab
2. Set throttling to "Offline"
3. Select a language and click "Find Repository"
4. Should see error state
5. Click "Try Again" → returns to empty state
6. Set network back to "Online"
7. Try again → should work

---

### Test 10: API Rate Limiting
**Expected Behavior:**
- ✅ After ~60 requests, rate limit error appears
- ✅ Error message shows when to retry
- ✅ Format: "GitHub API rate limit exceeded. Try again after [time]"

**Steps:**
1. Make multiple rapid requests (click refresh many times)
2. Eventually hit rate limit (60 requests/hour for unauthenticated)
3. Verify error message shows reset time
4. Wait until reset time and try again

**Check Response Headers:**
```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 0
X-RateLimit-Reset: [timestamp]
```

---

### Test 11: Responsive Design - Desktop
**Expected Behavior:**
- ✅ Layout looks good on full screen
- ✅ Stats display in a row (3 columns)
- ✅ Repository name and link are side-by-side
- ✅ Proper spacing and padding

**Steps:**
1. View on desktop browser (> 600px width)
2. Verify layout is horizontal where appropriate

---

### Test 12: Responsive Design - Mobile
**Expected Behavior:**
- ✅ Layout adapts to narrow screen
- ✅ Stats stack vertically (1 column)
- ✅ Repository name and link stack
- ✅ Font sizes are readable
- ✅ Buttons are full width and easy to tap

**Steps:**
1. Open Developer Tools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select "iPhone 12 Pro" or similar
4. Test all functionality on mobile view
5. Try different device sizes

---

### Test 13: Animations and Transitions
**Expected Behavior:**
- ✅ Page elements fade in on load
- ✅ State transitions are smooth
- ✅ Buttons have hover effects (desktop)
- ✅ Loading spinner rotates smoothly
- ✅ Repository card fades in

**Steps:**
1. Reload page and watch initial animation
2. Hover over buttons (should lift and show shadow)
3. Watch state transitions (smooth fades)
4. Observe loading spinner rotation

---

### Test 14: Console Errors
**Expected Behavior:**
- ✅ No JavaScript errors in console
- ✅ No CSS warnings
- ✅ All resources load successfully

**Steps:**
1. Open Developer Tools → Console
2. Perform all actions (select language, fetch repo, refresh)
3. Verify no red error messages appear

**Acceptable Console Messages:**
- Network requests (gray/blue)
- Informational logs (if any)

---

### Test 15: Link Functionality
**Expected Behavior:**
- ✅ "View on GitHub →" opens repository in new tab
- ✅ Footer link to GitHub API docs works
- ✅ Links have hover effects

**Steps:**
1. Fetch a repository
2. Click "View on GitHub →"
3. Verify it opens the correct repository in new tab
4. Go back to app
5. Click footer link "GitHub API"
6. Verify it opens GitHub docs

---

## 🐛 Common Issues and Solutions

### Issue 1: Dropdown is Empty
**Cause:** Failed to load languages JSON
**Solution:** 
- Check internet connection
- Check browser console for errors
- Verify URL is accessible

### Issue 2: "Find Repository" Button Stays Disabled
**Cause:** Language not selected properly
**Solution:**
- Ensure you select an actual language (not the placeholder)
- Check console for JavaScript errors

### Issue 3: Loading State Never Ends
**Cause:** API request failed silently
**Solution:**
- Check Network tab for failed requests
- Verify GitHub API is accessible
- Check for rate limiting

### Issue 4: Rate Limit Exceeded
**Cause:** Made too many requests (60/hour limit)
**Solution:**
- Wait for the reset time shown in error message
- Consider implementing GitHub OAuth for higher limits (5000/hour)

### Issue 5: Same Repository Appears Multiple Times
**Cause:** Random selection from limited pool
**Solution:**
- This is expected behavior
- Try different languages for more variety
- The app fetches from random pages to increase variety

---

## 📊 Performance Checklist

- [ ] Page loads in < 2 seconds
- [ ] Language dropdown populates in < 1 second
- [ ] Repository fetch completes in < 3 seconds (depends on network)
- [ ] Animations are smooth (60fps)
- [ ] No layout shifts during loading
- [ ] Images/icons load properly

---

## ✅ Final Verification

After completing all tests, verify:

- [ ] All UI states work correctly (empty, loading, success, error)
- [ ] API integration functions properly
- [ ] Error handling is graceful
- [ ] Responsive design works on mobile and desktop
- [ ] All links work correctly
- [ ] No console errors
- [ ] Animations are smooth
- [ ] User experience is intuitive

---

## 🎉 Success Criteria

Your application passes if:
- ✅ All 15 test cases pass
- ✅ No critical console errors
- ✅ Responsive on mobile and desktop
- ✅ Handles errors gracefully
- ✅ Provides good user experience

---

## 📝 Notes

- GitHub API rate limit: 60 requests/hour (unauthenticated)
- Some languages may have fewer repositories
- Network speed affects loading times
- Random selection means occasional duplicates are normal

**Happy Testing! 🚀**

