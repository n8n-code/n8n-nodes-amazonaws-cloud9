import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create Environment EC 2",
					"value": "Create Environment EC 2",
					"action": "Create Environment EC 2",
					"description": "Creates an Cloud9 development environment, launches an Amazon Elastic Compute Cloud (Amazon EC2) instance, and then connects from the instance to the environment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2"
						}
					}
				},
				{
					"name": "Create Environment Membership",
					"value": "Create Environment Membership",
					"action": "Create Environment Membership",
					"description": "Adds an environment member to an Cloud9 development environment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership"
						}
					}
				},
				{
					"name": "Delete Environment",
					"value": "Delete Environment",
					"action": "Delete Environment",
					"description": "Deletes an Cloud9 development environment. If an Amazon EC2 instance is connected to the environment, also terminates the instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment"
						}
					}
				},
				{
					"name": "Delete Environment Membership",
					"value": "Delete Environment Membership",
					"action": "Delete Environment Membership",
					"description": "Deletes an environment member from a development environment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership"
						}
					}
				},
				{
					"name": "Describe Environment Memberships",
					"value": "Describe Environment Memberships",
					"action": "Describe Environment Memberships",
					"description": "Gets information about environment members for an Cloud9 development environment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships"
						}
					}
				},
				{
					"name": "Describe Environment Status",
					"value": "Describe Environment Status",
					"action": "Describe Environment Status",
					"description": "Gets status information for an Cloud9 development environment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus"
						}
					}
				},
				{
					"name": "Describe Environments",
					"value": "Describe Environments",
					"action": "Describe Environments",
					"description": "Gets information about Cloud9 development environments.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments"
						}
					}
				},
				{
					"name": "List Environments",
					"value": "List Environments",
					"action": "List Environments",
					"description": "Gets a list of Cloud9 development environment identifiers.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Gets a list of the tags associated with an Cloud9 development environment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "<p>Adds tags to an Cloud9 development environment.</p> <important> <p>Tags that you add to an Cloud9 environment by using this method will NOT be automatically propagated to underlying resources.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes tags from an Cloud9 development environment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource"
						}
					}
				},
				{
					"name": "Update Environment",
					"value": "Update Environment",
					"action": "Update Environment",
					"description": "Changes the settings of an existing Cloud9 development environment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment"
						}
					}
				},
				{
					"name": "Update Environment Membership",
					"value": "Update Environment Membership",
					"action": "Update Environment Membership",
					"description": "Changes the settings of an existing environment member for an Cloud9 development environment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service Create Environment EC 2",
					"value": "AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "<p>The name of the environment to create.</p> <p>This name is visible to other IAM users in the same Amazon Web Services account.</p>",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the environment to create.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "clientRequestToken",
			"type": "string",
			"default": "",
			"description": "<p>A unique, case-sensitive string that helps Cloud9 to ensure this operation completes no more than one time.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html\">Client Tokens</a> in the <i>Amazon EC2 API Reference</i>.</p>",
			"routing": {
				"send": {
					"property": "clientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Type",
			"name": "instanceType",
			"type": "string",
			"default": "",
			"description": "The type of instance to connect to the environment (for example, <code>t2.micro</code>).",
			"routing": {
				"send": {
					"property": "instanceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"displayName": "Subnet Id",
			"name": "subnetId",
			"type": "string",
			"default": "",
			"description": "The ID of the subnet in Amazon VPC that Cloud9 will use to communicate with the Amazon EC2 instance.",
			"routing": {
				"send": {
					"property": "subnetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"displayName": "Image Id",
			"name": "imageId",
			"type": "string",
			"default": "",
			"description": "<p>The identifier for the Amazon Machine Image (AMI) that's used to create the EC2 instance. To choose an AMI for the instance, you must specify a valid AMI alias or a valid Amazon EC2 Systems Manager (SSM) path.</p> <p>The default Amazon Linux AMI is currently used if the parameter isn't explicitly assigned a value in the request. </p> <p>In the future the parameter for Amazon Linux will no longer be available when you specify an AMI for your instance. Amazon Linux 2 will then become the default AMI, which is used to launch your instance if no parameter is explicitly defined.</p> <p> <b>AMI aliases </b> </p> <ul> <li> <p> <b>Amazon Linux (default): <code>amazonlinux-1-x86_64</code> </b> </p> </li> <li> <p>Amazon Linux 2: <code>amazonlinux-2-x86_64</code> </p> </li> <li> <p>Ubuntu 18.04: <code>ubuntu-18.04-x86_64</code> </p> </li> </ul> <p> <b>SSM paths</b> </p> <ul> <li> <p> <b>Amazon Linux (default): <code>resolve:ssm:/aws/service/cloud9/amis/amazonlinux-1-x86_64</code> </b> </p> </li> <li> <p>Amazon Linux 2: <code>resolve:ssm:/aws/service/cloud9/amis/amazonlinux-2-x86_64</code> </p> </li> <li> <p>Ubuntu 18.04: <code>resolve:ssm:/aws/service/cloud9/amis/ubuntu-18.04-x86_64</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "imageId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"displayName": "Automatic Stop Time Minutes",
			"name": "automaticStopTimeMinutes",
			"type": "number",
			"default": 0,
			"description": "The number of minutes until the running instance is shut down after the environment has last been used.",
			"routing": {
				"send": {
					"property": "automaticStopTimeMinutes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"displayName": "Owner Arn",
			"name": "ownerArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the environment owner. This ARN can be the ARN of any IAM principal. If this value is not specified, the ARN defaults to this environment's creator.",
			"routing": {
				"send": {
					"property": "ownerArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "An array of key-value pairs that will be associated with the new Cloud9 development environment.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"displayName": "Connection Type",
			"name": "connectionType",
			"type": "options",
			"default": "CONNECT_SSH",
			"description": "<p>The connection type used for connecting to an Amazon EC2 environment. Valid values are <code>CONNECT_SSH</code> (default) and <code>CONNECT_SSM</code> (connected through Amazon EC2 Systems Manager).</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cloud9/latest/user-guide/ec2-ssm.html\">Accessing no-ingress EC2 instances with Amazon EC2 Systems Manager</a> in the <i>Cloud9 User Guide</i>.</p>",
			"options": [
				{
					"name": "CONNECT SSH",
					"value": "CONNECT_SSH"
				},
				{
					"name": "CONNECT SSM",
					"value": "CONNECT_SSM"
				}
			],
			"routing": {
				"send": {
					"property": "connectionType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"displayName": "Dry Run",
			"name": "dryRun",
			"type": "boolean",
			"default": true,
			"description": "Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.",
			"routing": {
				"send": {
					"property": "dryRun",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment EC 2"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment Membership"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service Create Environment Membership",
					"value": "AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Environment Id",
			"name": "environmentId",
			"type": "string",
			"default": "",
			"description": "The ID of the environment that contains the environment member you want to add.",
			"routing": {
				"send": {
					"property": "environmentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Arn",
			"name": "userArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the environment member you want to add.",
			"routing": {
				"send": {
					"property": "userArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Permissions",
			"name": "permissions",
			"type": "options",
			"default": "read-write",
			"description": "<p>The type of environment member permissions you want to associate with this environment member. Available values include:</p> <ul> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>",
			"options": [
				{
					"name": "Read Write",
					"value": "read-write"
				},
				{
					"name": "Read Only",
					"value": "read-only"
				}
			],
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment Membership"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment Membership"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Environment"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.DeleteEnvironment",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service Delete Environment",
					"value": "AWSCloud9WorkspaceManagementService.DeleteEnvironment"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Environment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Environment Id",
			"name": "environmentId",
			"type": "string",
			"default": "",
			"description": "The ID of the environment to delete.",
			"routing": {
				"send": {
					"property": "environmentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Environment"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Environment Membership"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service Delete Environment Membership",
					"value": "AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Environment Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Environment Id",
			"name": "environmentId",
			"type": "string",
			"default": "",
			"description": "The ID of the environment to delete the environment member from.",
			"routing": {
				"send": {
					"property": "environmentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Environment Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Arn",
			"name": "userArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the environment member to delete from the environment.",
			"routing": {
				"send": {
					"property": "userArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Environment Membership"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Environment Membership"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Memberships"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Memberships"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Memberships"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service Describe Environment Memberships",
					"value": "AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Memberships"
					]
				}
			}
		},
		{
			"displayName": "User Arn",
			"name": "userArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of an individual environment member to get information about. If no value is specified, information about all environment members are returned.",
			"routing": {
				"send": {
					"property": "userArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Memberships"
					]
				}
			}
		},
		{
			"displayName": "Environment Id",
			"name": "environmentId",
			"type": "string",
			"default": "",
			"description": "The ID of the environment to get environment member information about.",
			"routing": {
				"send": {
					"property": "environmentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Memberships"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The type of environment member permissions to get information about. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul> <p>If no value is specified, information about all environment members are returned.</p>",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Memberships"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "During a previous call, if there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Memberships"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of environment members to get information about.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Memberships"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Memberships"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service Describe Environment Status",
					"value": "AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Environment Id",
			"name": "environmentId",
			"type": "string",
			"default": "",
			"description": "The ID of the environment to get status information about.",
			"routing": {
				"send": {
					"property": "environmentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environment Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.DescribeEnvironments",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service Describe Environments",
					"value": "AWSCloud9WorkspaceManagementService.DescribeEnvironments"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environments"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Environment Ids",
			"name": "environmentIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The IDs of individual environments to get information about.",
			"routing": {
				"send": {
					"property": "environmentIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Environments"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Environments"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Environments"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.ListEnvironments",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service List Environments",
					"value": "AWSCloud9WorkspaceManagementService.ListEnvironments"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Environments"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "During a previous call, if there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Environments"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of environments to get identifiers for.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Environments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Environments"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service List Tags For Resource",
					"value": "AWSCloud9WorkspaceManagementService.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the Cloud9 development environment to get the tags for.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.TagResource",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service Tag Resource",
					"value": "AWSCloud9WorkspaceManagementService.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the Cloud9 development environment to add tags to.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The list of tags to add to the given Cloud9 development environment.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service Untag Resource",
					"value": "AWSCloud9WorkspaceManagementService.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the Cloud9 development environment to remove tags from.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The tag names of the tags to remove from the given Cloud9 development environment.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.UpdateEnvironment",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service Update Environment",
					"value": "AWSCloud9WorkspaceManagementService.UpdateEnvironment"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Environment Id",
			"name": "environmentId",
			"type": "string",
			"default": "",
			"description": "The ID of the environment to change settings.",
			"routing": {
				"send": {
					"property": "environmentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A replacement name for the environment.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Any new or replacement description for the environment.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Managed Credentials Action",
			"name": "managedCredentialsAction",
			"type": "options",
			"default": "ENABLE",
			"description": "<p>Allows the environment owner to turn on or turn off the Amazon Web Services managed temporary credentials for an Cloud9 environment by using one of the following values:</p> <ul> <li> <p> <code>ENABLE</code> </p> </li> <li> <p> <code>DISABLE</code> </p> </li> </ul> <note> <p>Only the environment owner can change the status of managed temporary credentials. An <code>AccessDeniedException</code> is thrown if an attempt to turn on or turn off managed temporary credentials is made by an account that's not the environment owner.</p> </note>",
			"options": [
				{
					"name": "ENABLE",
					"value": "ENABLE"
				},
				{
					"name": "DISABLE",
					"value": "DISABLE"
				}
			],
			"routing": {
				"send": {
					"property": "managedCredentialsAction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment Membership"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership",
			"type": "options",
			"options": [
				{
					"name": "AWS Cloud 9 Workspace Management Service Update Environment Membership",
					"value": "AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Environment Id",
			"name": "environmentId",
			"type": "string",
			"default": "",
			"description": "The ID of the environment for the environment member whose settings you want to change.",
			"routing": {
				"send": {
					"property": "environmentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Arn",
			"name": "userArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the environment member whose settings you want to change.",
			"routing": {
				"send": {
					"property": "userArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Permissions",
			"name": "permissions",
			"type": "options",
			"default": "read-write",
			"description": "<p>The replacement type of environment member permissions you want to associate with this environment member. Available values include:</p> <ul> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>",
			"options": [
				{
					"name": "Read Write",
					"value": "read-write"
				},
				{
					"name": "Read Only",
					"value": "read-only"
				}
			],
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment Membership"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment Membership"
					]
				}
			}
		},
];
