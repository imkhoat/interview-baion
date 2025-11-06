# Vue.js Development Exercises

This project is a Vue 3 application with Vite and Tailwind CSS. Below are the exercises that need to be completed to develop the application.

## 🚀 Exercise 1: Installation and Running the Project

### Objective
Install the necessary packages and successfully run the application.

### Instructions
1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open browser and access the address shown in terminal (usually `http://localhost:5173`)

### Expected Results
- Application runs successfully without errors
- Website displays in browser

---

## 🐛 Exercise 2: Fix User List Display Errors

### Objective
Fix errors in the `UserList.vue` component so the user list displays correctly on screen.

### Requirements
1. The `UserList.vue` component is currently empty or not working
2. Create a user list with the following information:
   - ID
   - Name
   - Email
   - Role
3. Display the list as a table or formatted list
4. Use Tailwind CSS for styling

### Hints
- Create a sample data array or fetch from API
- Use `v-for` to render the list
- Ensure component is imported and used in `App.vue`

### Expected Results
- User list displays all information
- Beautiful, readable interface
- No errors in console

---

## 🔍 Exercise 3: Fix Search Feature

### Objective
The search feature is currently not working. Fix it and ensure it works correctly.

### Requirements
1. Check the Input search component in `UserList` to ensure the feature works
2. Search by:
   - User name
   - Email
   - Role
3. Search results must update in real-time as user types
4. Display message when no results found

### Expected Results
- Search works smoothly
- Results update immediately when typing
- Display correct results or "no results found" message
- Propose solution to improve UX for search feature

---

## ⚡ Exercise 4: Optimize Application Performance

### Objective
Find and apply solutions to make the application run smoother and optimize performance.

### Expected Results
- Application runs smoother with large data volumes
- Reduce unnecessary re-renders
- Faster page loading
- Better user experience

---

## 🎨 Exercise 5: Integrate shadcn-vue

### Objective
Install and configure shadcn-vue library (latest version) into the project, ensuring components work well.

### Requirements
1. Install shadcn-vue:
   - Install package and necessary dependencies
   - Configure according to shadcn-vue instructions

2. Configuration:
   - Setup Tailwind CSS according to shadcn-vue requirements
   - Configure path aliases if needed
   - Setup component auto-import

3. Use components:
   - Replace or supplement current components with shadcn-vue components
   - Example: Use `Button`, `Input`, `Table` from shadcn-vue
   - Ensure styling is consistent with design system

4. Customization:
   - Customize theme colors if needed
   - Ensure components are responsive and accessible

---

## ✏️ Exercise 6: Add Create, Update, Delete Features for UserList

### Objective
Add CRUD (Create, Read, Update, Delete) functionality to manage the user list.

### Requirements

#### 1. Add User Feature (Create)
- Create "Add User" button or "+" icon to open new form
- Create modal or form dialog to enter information:
  - Name - required
  - Email - required, must be valid email
  - Role - required, can use dropdown/select
- Form validation before submit
- Automatically create new ID (can be max ID + 1 or UUID)
- Add new user to list and update UI

#### 2. Edit User Feature (Update)
- Add "Edit" button or edit icon on each UserListItem
- When clicked, open modal/form with user information pre-filled
- Allow editing: Name, Email, Role
- Form validation similar to add
- Save changes and update list
- ID cannot be changed

#### 3. Delete User Feature (Delete)
- Add "Delete" button or delete icon on each UserListItem
- When clicked, show confirmation dialog to confirm deletion
- After confirmation, delete user from list
- Can add "Undo" feature after deletion (optional)

### Expected Results
- Can add new user
- Can edit existing user information
- Can delete user with confirmation
- Clean code, easy to maintain
- No errors in console

---

## 📝 Notes

- Each exercise can be done independently but should be done sequentially
- Encouraged to commit code after each completed exercise
- Use debugging methods you normally use to solve problems in the project.
