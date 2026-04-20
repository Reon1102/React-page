# Implementation Plan

- [ ] 1. Write bug condition exploration test
  - **Property 1: Bug Condition** - Image Not Rendered in pd-card-image
  - **CRITICAL**: This test MUST FAIL on unfixed code - failure confirms the bug exists
  - **DO NOT attempt to fix the test or the code when it fails**
  - **NOTE**: This test encodes the expected behavior - it will validate the fix when it passes after implementation
  - **GOAL**: Surface counterexamples that demonstrate the bug exists
  - **Scoped PBT Approach**: Scope the property to the concrete failing case - any project with a defined, non-empty `img` field should render an `<img>` tag inside `.pd-card-image`
  - Render `PortfolioDetail` with a portfolio item containing a project with `img: "public/image/ec-site.png"`
  - Query the DOM for an `<img>` element inside `.pd-card-image`
  - Assert that the `<img>` element exists and its `src` contains `"public/image/ec-site.png"`
  - Also test: project with no `img` field → assert `.pd-card-image` contains a fallback placeholder (not an `<img>`)
  - Also test: project with `img: ""` (empty string) → assert fallback is rendered
  - Run test on UNFIXED code
  - **EXPECTED OUTCOME**: Test FAILS (this is correct - it proves the bug exists)
  - Document counterexamples found: e.g., "`.pd-card-image` is empty even when `project.img = 'public/image/ec-site.png'`; no `<img>` tag found in rendered output"
  - Mark task complete when test is written, run, and failure is documented
  - _Requirements: 1.1, 1.2, 1.3_

- [ ] 2. Write preservation property tests (BEFORE implementing fix)
  - **Property 2: Preservation** - Card Interaction and Content Display
  - **IMPORTANT**: Follow observation-first methodology
  - Observe on UNFIXED code: clicking a project card calls `setActiveProject` and opens `ProjectModal`
  - Observe on UNFIXED code: `ProjectModal` renders `<img src={project.img} alt="" />` correctly
  - Observe on UNFIXED code: each card renders `project.tag`, `project.title`, `project.desc`, and the link text `"詳細を見る →"`
  - Observe on UNFIXED code: the back button triggers `onClose`
  - Write property-based tests: for any project object (varying tag, title, desc, img), assert all text fields render correctly
  - Write property-based tests: for any project object, assert clicking the card opens the modal with the correct project data
  - Write property-based tests: for any project object, assert the modal renders `<img src={project.img} />` unchanged
  - Verify all preservation tests PASS on UNFIXED code before proceeding
  - **EXPECTED OUTCOME**: Tests PASS (this confirms baseline behavior to preserve)
  - Mark task complete when tests are written, run, and passing on unfixed code
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ] 3. Fix image rendering in PortfolioDetail.jsx

  - [ ] 3.1 Implement the fix
    - In `src/components/PortfolioDetail.jsx`, locate the `pd-card-image` div (currently `<div className="pd-card-image" />`)
    - Replace the empty self-closing div with a container div that conditionally renders its children
    - When `project.img` is truthy, render `<img src={project.img} alt={project.title || ""} />` inside the div
    - When `project.img` is falsy (undefined, null, or empty string), render `<div className="pd-card-placeholder" />` inside the div
    - Keep the `pd-card-image` class on the outer container div to preserve existing CSS styling
    - Make no other changes to the component
    - _Bug_Condition: isBugCondition(input) where renderedOutput contains empty `<div className="pd-card-image" />` and no `<img>` tag, regardless of project.img value_
    - _Expected_Behavior: when project.img is truthy → `<img src={project.img} alt={project.title || ""} />` rendered inside pd-card-image; when falsy → fallback placeholder rendered_
    - _Preservation: card click opens ProjectModal, modal renders image unchanged, back button calls onClose, tag/title/desc/link text all render correctly_
    - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 3.4, 3.5_

  - [ ] 3.2 Verify bug condition exploration test now passes
    - **Property 1: Expected Behavior** - Image Rendered in pd-card-image
    - **IMPORTANT**: Re-run the SAME test from task 1 - do NOT write a new test
    - The test from task 1 encodes the expected behavior
    - When this test passes, it confirms the expected behavior is satisfied
    - Run bug condition exploration test from step 1
    - **EXPECTED OUTCOME**: Test PASSES (confirms bug is fixed)
    - _Requirements: 2.1, 2.2, 2.3_

  - [ ] 3.3 Verify preservation tests still pass
    - **Property 2: Preservation** - Card Interaction and Content Display
    - **IMPORTANT**: Re-run the SAME tests from task 2 - do NOT write new tests
    - Run preservation property tests from step 2
    - **EXPECTED OUTCOME**: Tests PASS (confirms no regressions)
    - Confirm all card click, modal, back button, and text content tests still pass after fix

- [ ] 4. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
