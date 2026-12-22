type ApplicationStep = readonly [string, string];

const DEFAULT_ELIGIBILITY_RESULT =
  "If eligible, our team completes due diligence in 2 to 3 working days and contacts you. If not, the screen shows your reapply date.";

/** Standard online application steps shared by product pages. Only the form step text varies. */
export const onlineApplicationSteps = (
  applicationForm: string,
  eligibilityResult = DEFAULT_ELIGIBILITY_RESULT,
): readonly ApplicationStep[] => [
    [
      "Register or Log In",
      "Open the application pop-up and select Register New Account. Enter your details and verify your email and mobile with OTPs. Complete the security check and click Continue. If your number is already registered, the pop-up switches to Log In.",
    ],
    ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number and click Verify & Continue."],
    ["Fill the Application Form", applicationForm],
    ["Tick the Terms Box", "In the form, tick the Terms of Use and Privacy Policy box. Then click Proceed."],
    [
      "Check Final Review",
      "In the Final Review window, check your details. Edit any unlocked section, complete the security check and click Confirm & Proceed.",
    ],
    [
      "Enter Your Credit Score",
      "Your details are saved for 24 hours and cannot be edited. Enter your credit score from 300 to 900. You can enter it only once.",
    ],
    ["Check Your Eligibility Result", eligibilityResult],
    [
      "Track Your Application",
      "Click Track my application or open My Applications. Verify with the OTP sent to your mobile to see your status.",
    ],
  ];
