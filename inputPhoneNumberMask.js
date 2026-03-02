document.querySelector("input).addEventListener("input", applyPhoneNumberMask);

function applyPhoneNumberMask(e) {
    const phoneInput = this;
    let value = phoneInput.value;
    let cursorPosition = phoneInput.selectionStart;

    const deletingInputTypes = [
        "deleteContentBackward",
        "deleteContentForward",
        "deleteWordBackward",
        "deleteWordForward",
        "deleteSoftLineBackward",
        "deleteSoftLineForward",
        "deleteHardLineBackward",
        "deleteHardLineForward",
        "historyUndo",
        "historyRedo",
    ];
    const isDeleting = deletingInputTypes.includes(e.inputType);

    const digits = value.replace(/\D/g, "").slice(0, 11);
    const digitsLen = digits.length;
    let formattedValue = "";

    if (digitsLen === 0) {
        formattedValue = "";
    } else if (digitsLen === 1) {
        formattedValue = `(${digits}`;
    } else if (digitsLen === 2) {
        formattedValue = `(${digits}${!isDeleting ? ")" : ""}`;
    } else if (digitsLen <= 6) {
        formattedValue = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    } else if (digitsLen < 11) {
        formattedValue = `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6, 10)}`;
    } else {
        formattedValue = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
    }
    phoneInput.value = formattedValue;

    if (cursorPosition < digitsLen) {
        const newCursorPosition = cursorPosition + digitsLen - value.length;
        phoneInput.setSelectionRange(newCursorPosition, newCursorPosition);
    }
};
