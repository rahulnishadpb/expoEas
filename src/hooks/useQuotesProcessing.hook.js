import { useMemo } from 'react';
import { cloneDeep } from 'lodash';
import { COUNTRY_PRODUCT_IDS } from '../utilities/Constants';
import { addIdvTitlesToQuotes, getDynamicQuotes, handleRecommendedPlans, sortQuoteBasedOnBounds, updateQuotesBasedonAddons } from '../utilities/QuoteUtils';

const useQuotesProcessing = ({
    quotes,
    showShortlistedPlans,
    shortlistPlans,
    countryProductId,
    selectedTab,
    filters,
    enquiry,
    addOns,
    searchText,
    searchingQuotes
}) => {
    // Memoize processed quotes data
    const processedQuotesData = useMemo(() => {
        if (!quotes) return [];

        // Create a deep copy to avoid mutations
        let quotesData = cloneDeep(quotes);

        // Handle shortlisted plans filtering
        if (showShortlistedPlans) {
            quotesData = quotesData.map(item => ({
                ...item,
                quotes: item.quotes.filter(quote => shortlistPlans.get(String(quote.planId)))
            }));
        }

        // Handle car insurance specific logic
        if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && quotesData?.length > 0) {

            quotesData = getDynamicQuotes(selectedTab, quotesData);
            let quotes = quotesData[0]?.quotes;
            
            if (quotes) {
                let renewalQuotes;
                const idvFilter = filters.find(({ filterSortMasterId }) => filterSortMasterId === 5);
                
                if (idvFilter?.filterSortMasterValue !== 'SUM_ASSURED') {
                    quotes = sortQuoteBasedOnBounds(quotes);
                }
                
                const { renewalCarQuote, renewalCarQuotePlanId } = handleRecommendedPlans(quotes, enquiry);
                
                if (idvFilter?.filterSortMasterValue !== 'SUM_ASSURED') {
                    renewalQuotes = [
                        ...renewalCarQuote.filter(({ isWithinBounds }) => !isWithinBounds),
                        ...renewalCarQuote.filter(({ isWithinBounds }) => isWithinBounds)
                    ];
                } else {
                    renewalQuotes = renewalCarQuote;
                }
                
                if (idvFilter?.filterSortMasterValue !== 'SUM_ASSURED') {
                    if (Array.isArray(renewalCarQuotePlanId) && renewalCarQuotePlanId.length) {
                        quotes = quotes.filter(({ planId }) => !renewalCarQuotePlanId.includes(planId));
                    }
                } else {
                    quotes = quotes.filter(({ planId }) => !renewalCarQuotePlanId.includes(planId));
                }
                quotes.unshift(...renewalQuotes);
                quotes.forEach((plan) => {
                    if (renewalCarQuotePlanId.includes(plan.planId)) plan.title = 'Recommended';
                });
                
                quotes = updateQuotesBasedonAddons(quotes, addOns.length);
                quotes = addIdvTitlesToQuotes(quotes);
                quotesData = [{ quotes }];
            }
        }

        // Apply search filtering
        quotesData?.forEach((allQuotes) => {
            allQuotes._quotes = [...allQuotes.quotes].filter(quote => 
                searchText ? searchingQuotes(quote, searchText) : true
            );
        });
        return quotesData;
    }, [quotes, showShortlistedPlans, shortlistPlans, countryProductId, selectedTab, filters, enquiry, addOns, searchText, searchingQuotes]);

    // Memoize quotes length calculation
    const quotesLength = useMemo(() => 
        processedQuotesData?.flatMap(item => item.quotes)?.length || 0, 
        [processedQuotesData]
    );

    // Check if all quotes are empty
    const hasNoQuotes = useMemo(() => 
        processedQuotesData?.every(allQuotes => allQuotes?.quotes?.length === 0), 
        [processedQuotesData]
    );

    // Check if search has no results
    const hasNoSearchResults = useMemo(() => 
        processedQuotesData?.every(allQuotes => searchText ? allQuotes?._quotes?.length === 0 : false), 
        [processedQuotesData, searchText]
    );

    return {
        processedQuotesData,
        quotesLength,
        hasNoQuotes,
        hasNoSearchResults
    };
};

export default useQuotesProcessing; 