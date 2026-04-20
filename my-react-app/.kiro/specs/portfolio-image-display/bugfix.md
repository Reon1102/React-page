# Bugfix Requirements Document

## Introduction

Portfolio project cards in PortfolioDetail.jsx are not displaying images even though image paths are defined in translations.js. The `pd-card-image` div is empty and never renders the `project.img` data, resulting in blank image areas on all portfolio project cards. This affects user experience by showing incomplete project information and reduces the visual appeal of the portfolio section.

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN a portfolio project has an `img` field defined in translations.js THEN the system renders an empty `<div className="pd-card-image" />` without displaying the image

1.2 WHEN a portfolio project does not have an `img` field defined in translations.js THEN the system renders an empty `<div className="pd-card-image" />` with no fallback or placeholder

1.3 WHEN the portfolio detail page loads THEN the system displays blank image areas for all project cards regardless of whether image paths exist in the data

### Expected Behavior (Correct)

2.1 WHEN a portfolio project has an `img` field defined in translations.js THEN the system SHALL render an `<img>` tag inside the `pd-card-image` div using the `project.img` path as the src attribute

2.2 WHEN a portfolio project does not have an `img` field defined in translations.js THEN the system SHALL render a fallback placeholder or empty state in the `pd-card-image` div to indicate no image is available

2.3 WHEN the portfolio detail page loads THEN the system SHALL display the actual project images for cards with image data and appropriate fallbacks for cards without image data

### Unchanged Behavior (Regression Prevention)

3.1 WHEN a user clicks on a project card THEN the system SHALL CONTINUE TO open the ProjectModal with the correct project details

3.2 WHEN the ProjectModal is displayed THEN the system SHALL CONTINUE TO show the project image using `<img src={project.img} alt="" />` as it currently does

3.3 WHEN a user clicks the back button THEN the system SHALL CONTINUE TO return to the portfolio list view

3.4 WHEN the portfolio detail page renders THEN the system SHALL CONTINUE TO display the project tag, title, description, and "詳細を見る →" link for each card

3.5 WHEN a user interacts with the portfolio grid THEN the system SHALL CONTINUE TO maintain the current card layout and styling
