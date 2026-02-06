# Issues for Classification

Each issue below should be classified as either **Good first issue** or **Help wanted**. The classification is not stated in the issue text; classify based on scope, difficulty, and impact.

---

## Issue 1

**Title:** Status filter option shows "Compeleted" instead of "Completed"

**Description:**
On the Tasks page, the filter bar has a button for the completed status. The label currently reads "Compeleted" (with an extra 'e'). This should be corrected to "Completed" so the UI is consistent with the rest of the app and with standard spelling.

**Steps to reproduce:** Open the Tasks page and look at the filter buttons next to "All" and "To do".

---

## Issue 2

**Title:** Unused constant in FilterBar component

**Description:**
In `src/components/FilterBar/FilterBar.tsx`, a constant `FILTER_BAR_ID` is defined but never used. This adds noise and may have been intended for an `id` or `aria-describedby` attribute. Either use it for accessibility (e.g. on the container or for associating a label) or remove it.

---

## Issue 3

**Title:** Dashboard illustration image has no alt text

**Description:**
The dashboard page includes an illustration image (`/illustration.svg`) in the "Recent activity" section. The `<img>` element does not have an `alt` attribute. Screen readers and failed image loads need a text alternative. Please add an appropriate `alt` value (or `alt=""` if the image is decorative).

---

## Issue 4

**Title:** Primary blue color duplicated in multiple stylesheets

**Description:**
The same hex color `#3b82f6` appears in both `src/styles/global.css` (in the `.card-highlight` rule) and `src/components/Card/Card.module.css` (in the `.highlight` rule). The project already defines `--color-primary: #3b82f6` in `:root`. Replace the duplicated hex values with the existing variable so we have a single source of truth for the primary color.

---

## Issue 5

**Title:** Debug logging left in useTasks hook

**Description:**
In `src/hooks/useTasks.ts`, there is a `console.log('tasks loaded', mockTasks.length)` call inside the effect. This was likely added during development and should be removed before production so the console stays clean and we don’t leak implementation details.

---

## Issue 6

**Title:** Notification icon button has no accessible name

**Description:**
In the header, the notification icon (bell) is implemented as a link/button with only an emoji or icon inside. There is no `aria-label` or other accessible name, so screen reader users don’t know what the control does. Please add an appropriate `aria-label` (e.g. "Open notifications") so the control is accessible.

---

## Issue 7

**Title:** Extract "Load more" button label to a shared constant

**Description:**
The Tasks list page uses the string "Load more" as the label for the pagination button. For consistency and to make future internationalization easier, user-facing strings like this should live in a shared constants or i18n module. Please introduce a constant (e.g. in `src/constants/labels.ts`) and use it for the "Load more" button.

---

## Issue 8

**Title:** Task list uses array index as React key

**Description:**
In `src/pages/Tasks/TaskListPage.tsx`, the task list is rendered with `paginated.map((task, index) => <TaskCard key={index} task={task} />)`. Using the array index as `key` can cause incorrect component reuse and state when the list is reordered or filtered. Keys should be stable and unique per item; `task.id` is available and should be used instead.

---

## Issue 9

**Title:** API task list page does not show loading or error state

**Description:**
The page that fetches tasks from the API (e.g. the view at `/tasks/api` using `useApiTasks`) currently renders the task list without handling loading or error states. When the request is in flight, users see an empty or stale list; when it fails, they get no feedback. The page should display a loading indicator while fetching and an error message (with optional retry) when the request fails.

---

## Issue 10

**Title:** useGlobalKeyDown hook does not remove keydown listener on unmount

**Description:**
The `useGlobalKeyDown` hook in `src/hooks/useGlobalKeyDown.ts` adds a `keydown` listener to `window` in a `useEffect`, but the effect does not return a cleanup function. When the component that uses this hook unmounts, the listener remains attached, which can cause memory leaks and unexpected behavior (e.g. calling setState on an unmounted component). The effect should remove the listener in its cleanup.

---

## Issue 11

**Title:** Settings form does not validate email format

**Description:**
The Settings page has a form with Display name and Email fields. Right now we only check that the name is non-empty before allowing save; the email field is not validated. Add validation for the email field (format and/or required) so users cannot save an invalid or empty email. Show an error message when validation fails and consider disabling the submit button until the form is valid.

---

## Issue 12

**Title:** Task list performance with large datasets

**Description:**
The task list currently renders all visible task cards in the DOM at once. With a large number of tasks (e.g. hundreds or thousands), this can lead to slow initial render and scroll performance. We should consider virtualizing the list (e.g. only rendering items in viewport) or another strategy to keep the UI responsive with large lists. This may involve adding a dependency or refactoring the list component.

---

## Issue 13

**Title:** API client returns untyped data; no runtime validation

**Description:**
The `fetchTasks` and `fetchTaskById` functions in `src/utils/api.ts` return `Promise<unknown[]>` and `Promise<unknown>` respectively. The responses are used as task data without runtime validation, so a change in the API contract or malformed data could cause runtime errors or incorrect rendering. We should add runtime validation (e.g. with Zod or a simple type guard) and type the return values so the rest of the app can rely on the shape of the data.

---

## Issue 14

**Title:** Empty state when task list filter has no results

**Description:**
On the Tasks page, when the user selects a status filter and there are no tasks matching that status, the list area is just empty with no explanation. Add a short message (e.g. "No tasks match this filter") when the filtered list is empty, and optionally a link or button to clear the filter so users don’t think the page is broken.

---

## Issue 15

**Title:** Inconsistent form validation and error display on Settings page

**Description:**
The Settings form currently validates only the display name (non-empty) before allowing save. Error messages are not shown for invalid or empty fields, and there is no unified pattern for validation (e.g. on blur vs submit) or for displaying field-level errors. We need a consistent approach: validate required fields and email format, show clear error messages next to the relevant fields, and optionally prevent submit until the form is valid.

---

## Issue 16

**Title:** FilterBar duplicates status labels; use shared constants

**Description:**
FilterBar defines its own `STATUS_OPTIONS` array with status labels (To do, In progress, Completed), while the rest of the app uses `STATUS_LABELS` from `src/constants/labels.ts` for the same values. This duplication can get out of sync. Refactor FilterBar to use the shared `STATUS_LABELS` so status labels are defined in one place—either by building the filter options from `STATUS_LABELS` or by importing and reusing the same source.

---

*End of issues.*
