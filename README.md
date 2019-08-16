# Automated ticket analysis and esculation

![Zendesk Ticket](images/zendeskExample1.png)

The Serverless ticket sentiment analysys and automated esculation example "listens" for a Ticket creation event from Zendesk, analyses the ticket for a negative sentiment then automatically tags the ticket accordingly and envokes an automated workflow that esculates the ticket's priority according to customized SLA wait times.

Important: this application uses various AWS services and there are costs associated with these services after the Free Tier usage - please see the [AWS  pricing page](https://aws.amazon.com/pricing/) for details.  This applicaiton also requires a Zendesk account.

```bash
.
├── README.MD                       <-- This instructions file
├── nodejs                          <-- dir for the node applicaiton
│   └── lambdas                     <-- dir for the lambda functions
│   │   └── getFullTicket.js        <-- lambda function, uses Zendesk API to return Full ticket data
│   │   └── getSentiment.js         <-- lambda function, envoked Comprehend:DetectSentiment 
│   │   └── setPriority.js          <-- lambda function, uses Zendesk api to update ticket priority
│   │   └── setTags.js              <-- lambda function, uses Zendesk api to update ticket tags
│   └── package.json                <-- NodeJS dependencies and scripts
├── template.yml                    <-- SAM template
├── buildspec.yml                   <-- CodeBuild template
├── LICENSE                         <-- MIT license fileghjgh
```

## Requirements

* AWS CLI already configured with Administrator permission

## Installation Instructions

1. [Create an AWS account](https://portal.aws.amazon.com/gp/aws/developer/registration/index.html) if you do not already have one and login.
2. Go to the app's page on the [Serverless Application Repository](https://serverlessrepo.aws.amazon.com/applications/) and click "Deploy"
3. Provide the required app parameters (see parameter details below) and click "Deploy"

## Parameter Details
### Esculation Wait time parameters

* `SLA1Waits`: provide a level 1 wait time for tickets that has priotiry status "normal"
* `SLA2Waits`: provide a level 2 wait time for tickets that has priotiry status "High"
* `SLA3Waits`: provide a level 1 wait time for tickets that has priotiry status "Urgent"

### Zendesk Integration parameters
*   `ZenDeskUsernameKey`: Your Zendesk agent username that will connect to the Zedesk API
*   `ZenDeskTokenKey`: Your Zendesk API Token
*   `ZenDeskDomainKey`: Your Unique Zendesk Domain name (excluding https:// and .com)

## How it works

![Step Functions Ticket](images/stepFunctionExample1.png)

* This applicaiton deploys 4 lambda functions that are orchestrated via a single step function.
* The step function's execution is triggered when a ticket is created, via an event bridge integration with Zendesk.
* First the ticket's subject is a anlysed for negative sentiment using AWS Comprehend.  
* If it is found to be negative, then an API call is made to Zendesk to retrieve the tickets full metadata.
* A tag `negative` is applied to the ticket.
* The Ticket now enters the esculation loop, if the ticket is not closed it's `priority` is esculated after each wait time is reached.
* The step funtion exits/finishes when the ticket is closed, or the final esculation value `urgent` time is applied.
* This application is for educational purposes.

## Set up

* Deploy this serverless application with your Zendesk credentials and SLA wait times.
* Create a Zendesk Event Bus with Event Bridge(instructions below)

## Running the application

once set up is complete, simply create a ticket in Zendesk and see it's tag and priority update over the course of the step function's lidfcycle.

## Zenddesk Event bus with Event Bridge

==============================================

Copyright 2019 Amazon.com, Inc. or its affiliates. All Rights Reserved.

SPDX-License-Identifier: MIT-0