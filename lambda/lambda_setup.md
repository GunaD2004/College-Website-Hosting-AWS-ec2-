# AWS Lambda Function URL Configuration (Without API Gateway)

 ## 1. most important copy the "lambda_function.py "and past you lambda event code

## 2. Introduction

AWS Lambda Function URL provides an HTTPS endpoint to invoke a Lambda function directly.

In this project, we use Lambda Function URL to connect the College Website admission form to AWS Lambda without using Amazon API Gateway.


## 3. Step-by-Step Configuration

### Step 1: Open AWS Lambda

1. Log in to the AWS Management Console.
2. Search for **AWS Lambda**.
3. Open the Lambda service.
4. Select your existing Lambda function.

### Step 2: Navigate to Function URL

1. Open your Lambda function.
2. Select the **Configuration** tab.
3. Select **Function URL** from the left-side menu.
4. Click **Create function URL**.

### Step 3: Configure Function URL

Configure the following settings:

| Setting     | Configuration          |
| ----------- | ---------------------- |
| Auth Type   | NONE (public endpoint) |
| Invoke Mode | BUFFERED               |
| API Gateway | Not Required           |

**Note:** HTTP method is not selected during Function URL creation. The frontend sends an HTTP POST request.

### Step 4: Configure CORS

Configure Cross-Origin Resource Sharing (CORS):

- Allowed origin: Your website's public IP.
- Allowed methods: POST.
- Allowed headers: Content-Type.

For development, you can use `*` as the allowed origin, but restrict it to your website's domain for production.

### Step 5: Create Function URL

1. Review the configuration.
2. Click **Create** or **Save**.
3. AWS generates an HTTPS Function URL.
4. Copy the generated URL.

Example:

```text
https://xxxxxxxx.lambda-url.ap-south-1.on.aws/
```

### Step 6: Connect Lambda Function URL to JavaScript

Open the frontend `script.js` file.

```javascript
const LAMBDA_URL = "YOUR_LAMBDA_FUNCTION_URL";
```
Replace `YOUR_LAMBDA_FUNCTION_URL` with your actual URL.


### Step 7: Configure Lambda Execution Role

1. Open the Lambda function.
2. Navigate to **Configuration**.
3. Select **Permissions**.
4. Create a new policy using json copy the given code and change youregin,acountid 
       {
	"Version": "2012-10-17",
	"Statement": [
		{
			"Sid": "Statement1",
			"Effect": "Allow",
			"Action": [
				"dynamodb:PutItem"
			],
			"Resource": [
				"arn:aws:dynamodb:you region:acountid:table/CollegeStudents"
			]
		}
	]
}
5. Click the execution role.
6. Attach an IAM policy that allows the required DynamoDB actions on the "CollegeStudents" table.

### Step 8: Test the Application

1. Open the College Website.
2. Fill in the admission form.
3. Submit the application.
4. Check the Lambda execution logs in Amazon CloudWatch.
5. Open Amazon DynamoDB.
6. Select the `CollegeStudents` table.
7. Verify the submitted application record.

## 4. Expected Workflow

1. Student visits the College Website.
2. Student submits the admission form.
3. JavaScript sends application data using HTTP POST.
4. Lambda Function URL receives the request.
5. Python Lambda function processes the application.
6. Application details are stored in DynamoDB.
7. Website displays the submission confirmation.

## 5. Security Considerations

- Auth type NONE allows public invocation of the Function URL.
- Use suitable authorization or abuse protection for a public website.
- Restrict CORS to trusted website origins.
- Never upload AWS credentials or private student information to GitHub.
- Give the Lambda execution role only the required DynamoDB permissions.

## 6. Important Note

This project uses **AWS Lambda Function URL directly**.

Amazon API Gateway is not used.

### AWS Services Used

- AWS Lambda
- Lambda Function URL
- Amazon DynamoDB
- AWS IAM
- Amazon CloudWatch

### Project Result

Successfully connected the College Website admission form to AWS Lambda using Function URL and stored application details in the `CollegeStudents` DynamoDB table.
