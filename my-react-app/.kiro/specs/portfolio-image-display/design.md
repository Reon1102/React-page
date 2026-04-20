# Portfolio Image Display Bugfix Design

## Overview

Portfolio project cards in `PortfolioDetail.jsx` are not displaying images even though image paths are defined in `translations.js`. The `pd-card-image` div is currently empty and never renders the `project.img` data. This fix will conditionally render an `<img>` tag when `project.img` exists, and display a fallback placeholder when it does not. The fix is minimal and localized to a single component, requiring no changes to the data layer.

## Glossary

- **Bug_Condition (C)**: The condition that triggers the bug - when a portfolio project card is rendered with the `pd-card-image` div empty, regardless of whether `project.img` data exists
- **Property (P)**: The desired behavior - when `project.img` exists, an `<img>` tag should be rendered; when it doesn't exist, a fallback placeholder should be shown
- **Preservation**: Existing card click behavior, modal display, back button functionality, and card content display that must remain unchanged by the fix
- **PortfolioDetail**: The component in `src/components/PortfolioDetail.jsx` that renders the portfolio detail page with a grid of project cards
- **project.img**: The image path property defined in `translations.js` for each project within a portfolio item's projects array
- **pd-card-image**: The CSS class for the div container that should display the project image

## Bug Details

### Bug Condition

The bug manifests when a portfolio project card is rendered in the `PortfolioDetail` component. The `pd-card-image` div is always rendered as an empty self-closing element `<div className="pd-card-image" />`, never checking whether `project.img` exists or rendering an `<img>` tag with the image source.

**Formal Specification:**
```
FUNCTION isBugCondition(input)
  INPUT: input of type { project: Object, renderedOutput: ReactElement }
  OUTPUT: boolean
  
  RETURN renderedOutput.contains(<div className="pd-card-image" />)
         AND renderedOutput.NOT_contains(<img>)
         AND (project.img IS_DEFINED OR project.img IS_UNDEFINED)
END FUNCTION
```

### Examples

- **Example 1**: Project "ECプラットフォーム構築" has `img: "public/image/ec-site.png"` defined in translations.js → Expected: `<img src="public/image/ec-site.png" />` rendered → Actual: Empty `<div className="pd-card-image" />` rendered
- **Example 2**: Project "CXO Works" has `img: "public/image/ec-site.png"` defined → Expected: Image displayed → Actual: Blank image area
- **Example 3**: A hypothetical project without an `img` field → Expected: Fallback placeholder displayed → Actual: Empty `<div className="pd-card-image" />` rendered (same as projects with images)
- **Edge Case**: Project with `img: ""` (empty string) → Expected: Fallback placeholder displayed → Actual: Empty div rendered

## Expected Behavior

### Preservation Requirements

**Unchanged Behaviors:**
- Clicking on a project card must continue to open the `ProjectModal` with the correct project details
- The `ProjectModal` must continue to display the project image using its existing `<img src={project.img} alt="" />` implementation
- Clicking the back button must continue to return to the portfolio list view
- Each card must continue to display the project tag, title, description, and "詳細を見る →" link
- The card grid layout and styling must remain unchanged

**Scope:**
All functionality that does NOT involve the `pd-card-image` div rendering should be completely unaffected by this fix. This includes:
- Card click handlers and modal opening logic
- Modal rendering and display
- Navigation and routing behavior
- Card text content rendering (tag, title, desc, link)
- CSS styling and layout

## Hypothesized Root Cause

Based on the bug description and code analysis, the root cause is clear:

1. **Missing Conditional Rendering**: The `pd-card-image` div in `PortfolioDetail.jsx` (line 60) is rendered as a self-closing empty element without any logic to check for `project.img` or render an `<img>` tag

2. **No Image Element**: There is no `<img>` tag within the `pd-card-image` div, so even though the data exists in `translations.js`, it is never consumed or displayed

3. **No Fallback Logic**: There is no conditional logic to handle cases where `project.img` might be undefined or empty, which would allow for a graceful fallback placeholder

## Correctness Properties

Property 1: Bug Condition - Image Rendering When Data Exists

_For any_ portfolio project where `project.img` is defined and non-empty, the fixed `PortfolioDetail` component SHALL render an `<img>` tag inside the `pd-card-image` div with the `src` attribute set to the value of `project.img`, making the project image visible to users.

**Validates: Requirements 2.1, 2.3**

Property 2: Preservation - Card Interaction and Content Display

_For any_ portfolio project card, the fixed component SHALL continue to render the project tag, title, description, and link text exactly as before, and SHALL continue to open the `ProjectModal` with correct project details when clicked, preserving all existing card functionality.

**Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5**

## Fix Implementation

### Changes Required

The root cause analysis is straightforward and the fix is minimal:

**File**: `src/components/PortfolioDetail.jsx`

**Function**: `PortfolioDetail` component (specifically the project card rendering section)

**Specific Changes**:
1. **Replace Empty Div with Conditional Rendering**: Replace line 60 `<div className="pd-card-image" />` with conditional logic that checks if `project.img` exists

2. **Render Image When Available**: When `project.img` is truthy (non-empty string), render an `<img>` tag with `src={project.img}` and appropriate `alt` attribute

3. **Render Fallback When Unavailable**: When `project.img` is falsy (undefined, null, or empty string), render a fallback placeholder div (can be empty or contain placeholder content)

4. **Maintain CSS Class**: Ensure the `pd-card-image` class is preserved on the container div to maintain existing styling

**Implementation Approach**:
```jsx
<div className="pd-card-image">
  {project.img ? (
    <img src={project.img} alt={project.title || ""} />
  ) : (
    <div className="pd-card-placeholder" />
  )}
</div>
```

## Testing Strategy

### Validation Approach

The testing strategy follows a two-phase approach: first, surface counterexamples that demonstrate the bug on unfixed code, then verify the fix works correctly and preserves existing behavior.

### Exploratory Bug Condition Checking

**Goal**: Surface counterexamples that demonstrate the bug BEFORE implementing the fix. Confirm that the `pd-card-image` div is empty even when `project.img` data exists.

**Test Plan**: Write tests that render the `PortfolioDetail` component with portfolio items containing projects with `img` fields. Query the DOM for `<img>` tags within `.pd-card-image` elements. Run these tests on the UNFIXED code to observe failures and confirm the root cause.

**Test Cases**:
1. **Image Data Exists Test**: Render a portfolio item with a project that has `img: "public/image/ec-site.png"` → Assert that `.pd-card-image` contains an `<img>` tag (will fail on unfixed code)
2. **Multiple Projects Test**: Render a portfolio item with multiple projects, all with `img` fields → Assert that each `.pd-card-image` contains an `<img>` tag (will fail on unfixed code)
3. **No Image Data Test**: Render a portfolio item with a project that has no `img` field → Assert that `.pd-card-image` contains a fallback placeholder (will fail on unfixed code)
4. **Empty String Test**: Render a project with `img: ""` → Assert fallback is rendered (may fail on unfixed code)

**Expected Counterexamples**:
- The `.pd-card-image` div will be empty (no children) even when `project.img` is defined
- No `<img>` tags will be found in the rendered output for project cards
- Root cause: The JSX renders `<div className="pd-card-image" />` without any conditional logic or children

### Fix Checking

**Goal**: Verify that for all inputs where the bug condition holds (projects with image data), the fixed component produces the expected behavior (renders an `<img>` tag).

**Pseudocode:**
```
FOR ALL project WHERE project.img IS_DEFINED AND project.img != "" DO
  renderedOutput := PortfolioDetail_fixed({ item: { projects: [project] } })
  imageElement := renderedOutput.querySelector('.pd-card-image img')
  ASSERT imageElement EXISTS
  ASSERT imageElement.src CONTAINS project.img
END FOR
```

### Preservation Checking

**Goal**: Verify that for all inputs, the fixed component produces the same behavior as the original for non-image-related functionality (card clicks, modal display, text content).

**Pseudocode:**
```
FOR ALL project IN testProjects DO
  originalBehavior := {
    cardClickOpensModal: true,
    modalDisplaysImage: true,
    cardDisplaysTag: project.tag,
    cardDisplaysTitle: project.title,
    cardDisplaysDesc: project.desc,
    cardDisplaysLink: "詳細を見る →"
  }
  
  fixedBehavior := observeBehavior(PortfolioDetail_fixed({ item: { projects: [project] } }))
  
  ASSERT fixedBehavior.cardClickOpensModal = originalBehavior.cardClickOpensModal
  ASSERT fixedBehavior.modalDisplaysImage = originalBehavior.modalDisplaysImage
  ASSERT fixedBehavior.cardDisplaysTag = originalBehavior.cardDisplaysTag
  ASSERT fixedBehavior.cardDisplaysTitle = originalBehavior.cardDisplaysTitle
  ASSERT fixedBehavior.cardDisplaysDesc = originalBehavior.cardDisplaysDesc
  ASSERT fixedBehavior.cardDisplaysLink = originalBehavior.cardDisplaysLink
END FOR
```

**Testing Approach**: Property-based testing is recommended for preservation checking because:
- It generates many test cases automatically across different project configurations
- It catches edge cases that manual unit tests might miss (e.g., projects with missing fields, special characters in titles)
- It provides strong guarantees that card interaction behavior is unchanged for all project inputs

**Test Plan**: Observe behavior on UNFIXED code first for card clicks and text display, then write property-based tests capturing that behavior to ensure it's preserved after the fix.

**Test Cases**:
1. **Card Click Preservation**: Observe that clicking a card opens the modal on unfixed code → Write test to verify this continues after fix
2. **Modal Display Preservation**: Observe that the modal displays the image correctly on unfixed code → Write test to verify modal is unaffected by fix
3. **Text Content Preservation**: Observe that tag, title, desc, and link are displayed on unfixed code → Write test to verify these continue to render after fix
4. **Back Button Preservation**: Observe that the back button works on unfixed code → Write test to verify navigation is unaffected

### Unit Tests

- Test that `PortfolioDetail` renders an `<img>` tag when `project.img` exists
- Test that `PortfolioDetail` renders a fallback placeholder when `project.img` is undefined
- Test that `PortfolioDetail` renders a fallback placeholder when `project.img` is an empty string
- Test that the `<img>` tag has the correct `src` attribute matching `project.img`
- Test that card text content (tag, title, desc, link) continues to render correctly

### Property-Based Tests

- Generate random project objects with various `img` values (valid paths, undefined, null, empty string) and verify correct rendering
- Generate random portfolio items with multiple projects and verify each card renders its image correctly
- Generate random project objects and verify that card click behavior opens the modal with correct data
- Test that all card text fields render correctly across many randomly generated project configurations

### Integration Tests

- Test full portfolio detail page rendering with real data from `translations.js`
- Test clicking through multiple project cards and verifying modal displays
- Test that switching between different portfolio items (Web, Mobile, AI) displays images correctly
- Test that the back button returns to the portfolio list view after viewing project details
