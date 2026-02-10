import { getFilterList, getFilters } from "../actions/filterPopupActions";

const getFiltersData = async (enquiry, countryProductId, quotes, refUrl) => {
    try {
        if (!enquiry || !enquiry.filterSortUrl) return;
        let res = await getFilters(countryProductId, enquiry.filterSortUrl, refUrl);
        if (!res || res?.length === 0) return;
        res = res.filter(filter => ![25, 27].includes(filter?.filterSortMasterId));
        for (let item of res) {
            if (!item.values || item?.values?.length === 0) {
                // Fetch values for copayment filters
                if (item?.filterSortMasterId === 28 || item?.filterSortMasterId === 29) {
                    let response = await getFilterList(
                        item.path,
                        item.countryProductId,
                        enquiry.enquiryId,
                        item.params,
                        enquiry,
                        quotes,
                        refUrl
                    );
                    item.values = response;
                }
            }
        }
        return res;
    } catch (err) {
        console.error('Error fetching filters:', err);
    }
};

export default getFiltersData;
