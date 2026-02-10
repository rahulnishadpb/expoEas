
export const carJourneyUserSelection = (enquiry, selectionContext) => {
    const { quote } = selectionContext;
    const { isBorEligible, isBorPlan } = quote;
    const { isBorRequired } = enquiry || {};

    if (isBorRequired && isBorPlan && isBorEligible) {
        const { toggleShowBorPopup } = selectionContext;
        toggleShowBorPopup();
        return false;
    }

    return true;
}
