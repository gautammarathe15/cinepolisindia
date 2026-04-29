Feature: 
  As a user
  launch the URL And Download the brochure for more 
  
  Scenario: After Successful Launch The URL
    Given User launches the URL "https://www.freshdirect.co.uk/"
    When User Click on About Us
    Then Our Story Options should be visible
    When user clicks on the Our Story Option and Find More Option
    Then fresh-kitchen page open user should be able to download the brochure successfully .