## 🗄️ DynamoDB Table Creation

### Step 1: Open AWS Console
- Login to AWS Management Console.
- Search for Amazon DynamoDB.

### Step 2: Create Table
- Select Tables.
- Click Create table.

### Step 3: Configure Table

| Setting         | Value |
|--------- -------|-------------|
| Table Name      | CollegeStudents |
| Partition Key   | ApplicationID |
| Key Type        | String |

### Step 4: Create Table
- Keep other settings at their appropriate defaults.
- Click Create table.
- Wait until the table status becomes Active.

### Step 5: Configure Lambda Access
- Open AWS IAM.
- Attach the required DynamoDB permissions to the Lambda execution role.
- Allow Lambda to write application records to the CollegeStudents table.

### Step 6: Test Database Integration
- Submit an application through the college website.
- Lambda receives the application data.
- Lambda writes the record into CollegeStudents.
- Open DynamoDB → Tables → CollegeStudents → Explore table items.
- Verify the submitted application record.

### Result
Successfully created the CollegeStudents DynamoDB table and integrated it with AWS Lambda for student admission application storage.