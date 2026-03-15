Feature: Error Validations
	Scenario Outline:Placing the order
		
		Given a login to Ecommerce2 application with "<username>" and "<password>"
		Then Verify error message is displayed

		Examples:
		|username           |password|
		|anshika@gmail.com| abc123|
		|shanthi@gmail.com|abc123|