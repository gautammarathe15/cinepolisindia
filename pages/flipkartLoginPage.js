class FlipkartLoginPage {
    constructor(page) {
        this.page = page;
        this.phoneInput = page.locator('input._2IX_2-._23E_6y'); // Mobile number input
        this.requestOTPButton = page.getByRole('button', { name: 'Request OTP' });
        this.otpInputs = page.locator('input._2IX_2-._3mX1_W'); // Assuming multiple inputs or single for OTP
    }

    async enterMobileNumber(mobile) {
        await this.phoneInput.fill(mobile);
        await this.requestOTPButton.click();
    }

    async enterOTP(otp) {
        // Programmatic OTP entry - if there are multiple boxes
        const otpDigits = otp.split('');
        const inputs = await this.otpInputs.all();
        if (inputs.length > 0) {
            for (let i = 0; i < otpDigits.length; i++) {
                await inputs[i].fill(otpDigits[i]);
            }
        } else {
            // If it's a single input box
            await this.page.keyboard.type(otp);
        }
    }
}

module.exports = { FlipkartLoginPage };
