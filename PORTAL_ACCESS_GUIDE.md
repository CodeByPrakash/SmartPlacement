# SmartPlacement Platform Access Guide

## How to access the TPO & Recruiter Portals!

My apologies! Previously, I mentioned you could select your role on the Registration page, but I hadn't actually added the dropdown input yet. I have just added the **Account Type / Role** dropdown to the registration page.

Here is how you can access and test the different portals:

### 1. Registering New Portal Accounts (The Easy Way)
1. Go to your local application running at [`http://localhost:3000/register`](http://localhost:3000/register).
2. Fill out a mock Name, Email, and Password.
3. Look for the new **"Account Type / Role"** dropdown field spanning the middle of the form.
4. Select **"TPO / Placement Cell Admin"** or **"Recruiter / Employer"**.
5. Click **Register**. (You can ignore the student profile details at the bottom of the form when registering for these admin roles).
6. You will be automatically redirected to your respective dashboard! 
   - TPOs will land on `/dashboard/tpo`
   - Recruiters will land on `/dashboard/recruiter`

### 2. Upgrading Existing Users via MongoDB 
If you already registered an account and wish to upgrade it to an admin:
1. Open your MongoDB instance (using MongoDB Compass, Mongo Shell, or your cloud provider dashboard).
2. Query the `placement_readiness` database -> `users` collection.
3. Find your user record by your `email`.
4. Modify the `role` field from `"student"` to `"tpo"` or `"recruiter"`.
5. Log out of your application and log back in to receive your updated JWT token granting you new access permissions!

### Included Portal Links:
If you are logged into a valid account, these direct routes will authorize you:
- **TPO Dashboard:** `/dashboard/tpo`
- **TPO Course Management:** `/dashboard/tpo/courses`
- **TPO Resume Review Queue:** `/dashboard/tpo/resumes`
- **Recruiter Live Access Portal:** `/dashboard/recruiter`
