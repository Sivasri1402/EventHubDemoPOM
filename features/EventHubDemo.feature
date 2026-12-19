Feature: EventHub Demo 

Scenario Outline:  Login

Given You are in LoginPage "<BASIC_URL>"
When you give "<username>" and "<password>" and click on loginbutton
Then verify the event page with your "<username>" and add event "<EVENT_TITLE>" details
When  verify eventtitle "<EVENT_TITLE>" in booking "<BASIC_URL>" you added and book your events
Then verify bookedevent "<EVENT_TITLE>" check the Refunddetails


 Examples:
     | BASIC_URL | username | password | EVENT_TITLE |
     |https://eventhub.rahulshettyacademy.com  | sivagowthi@gmail.com  | Abcd@1234  | GirlsEvent |