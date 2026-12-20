import json
import boto3
import uuid
import os
import traceback

dynamodb = boto3.resource("dynamodb")
table = dynamodb.Table(os.environ["TABLE_NAME"])


def lambda_handler(event, context):

    try:
        body = json.loads(event.get("body") or "{}")

        student_name = body.get("studentName", "").strip()
        email = body.get("email", "").strip()
        phone = body.get("phone", "").strip()
        course = body.get("course", "").strip()

        if not all([student_name, email, phone, course]):
            return response(400, {"message": "All fields are required"})

        application_id = str(uuid.uuid4())

        table.put_item(
            Item={
                "applicationId": application_id,
                "studentName": student_name,
                "email": email,
                "phone": phone,
                "course": course
            }
        )

        return response(200, {
            "message": "Application submitted successfully",
            "applicationId": application_id
        })

    except Exception as e:
        print("Application processing failed:", str(e))
        traceback.print_exc()

        return response(500, {
            "message": "Unable to process application",
            "error": str(e)
        })


def response(status, data):
    return {
        "statusCode": status,
        "headers": {
            "Content-Type": "application/json"
        },
        "body": json.dumps(data)
    }