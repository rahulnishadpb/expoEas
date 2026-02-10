import Configs from "../../../../api/Configs";

const originUrl = Configs.ORIGIN_URL;
const apiUrl = Configs.BASE_URL;

export const homeJsonDataLocalProd = {
  jsonData: {
    metaData: {
      countryProductId: 17,
    },
    appForceUpdate: {
      isUpdateAvailable: true,
      newAndroidVersion: '3.4.2',
      newIOSVersion: '3.4.2',
      isForceUpdate: true,
    },
    key: 'home',
    version: 3,
    title: '',
    event: [
      {
        category: '',
        action: '',
        label: '',
        params: [],
        eventAction: 'LOAD',
      },
    ],
    homeLogo: {
      next: {
        type: 'STEP',
        url: `${originUrl}/`,
      },
      imageUrl: `https://cdn.policybazaar.ae/pbuae/images/pb-homelogo.png`,
      altText: 'Policybazaar.ae',
    },
    logo: {
      next: {
        type: 'STEP',
        url: `${originUrl}/`,
      },
      imageUrl: `https://cdn.policybazaar.ae/common/images/logo.svg`,
      altText: 'Policybazaar.ae',
    },
    pageTitle:
      'Compare insurance, Apply for credit card & personal loan online',
    data: [
      {
        type: 'ADS_BANNER',
        key: 1,
        content: [
          {
            key: 1,
            imageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/ramadan_car_homepage.jpg',
            altText: 'Car ads banner',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: '1',
                pageId: '',
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=6`,
                rediectUrl:
                  `${originUrl}/car-insurance/buy-insurance/?utm_source=homepage&utm_medium=banner&utm_campaign=internal`,
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
          },
          {
            key: 2,
            imageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/health_homepage.jpg',
            altText: 'Health ads banner',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: '3',
                pageId: '',
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=6`,
                rediectUrl:
                  `${originUrl}/health-insurance/buy-insurance/?utm_source=homepage&utm_medium=banner&utm_campaign=internal`,
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
          },
          {
            key: 3,
            imageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/investment-campaign.png',
            altText: 'Investment ads banner',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: '4',
                pageId: '',
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=6`,
                rediectUrl:
                  `${originUrl}/investment-plans/buy-insurance/?utm_source=homepage&utm_medium=banner&utm_campaign=internal`,
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
          },
          {
            key: 4,
            imageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/term-insurance-homepage.png',
            altText: 'Term Insurance ads banner',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: '5',
                pageId: '',
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=6`,
                rediectUrl:
                  `${originUrl}/term-insurance/buy-insurance/landing/?utm_source=homepage&utm_medium=banner&utm_campaign=internal`,
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
          },
          {
            key: 5,
            imageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/child-page-home-page-banner.jpg',
            altText: 'Term Insurance ads banner',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: '4',
                pageId: '',
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=6`,
                rediectUrl:
                  `${originUrl}/investment-plans/child-plans/?utm_source=homepage&utm_medium=banner&utm_campaign=internal`,
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
          },
        ],
      },
      {
        type: 'RECENT_SEARCHES',
        key: 2,
        label: 'Your Recent Searches',
      },
      {
        type: 'INSURANCE',
        key: 3,
        label: 'Explore Insurance type',
        content: [
          {
            key: 1,
            imageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/car-insurance-mobile-app.svg',
            darkImageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/car-insurance-mobile-app.svg',
            altText: 'Car Insurance',
            label: 'Car Insurance',
            message: 'Claim Assurance',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: '1',
                pageId: '',
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=19`,
                rediectUrl:
                  `${originUrl}/car-insurance/buy-insurance/?utm_source=homepage&utm_medium=icon&utm_campaign=internal`,
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
          },
          {
            key: 2,
            imageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/health-insurance-mobile-app.svg',
            darkImageUrl:
              `https://cdn.policybazaar.ae/pbuae/images/health-insurance-mobile-app.svg`,
            altText: 'Health Insurance',
            label: 'Health Insurance',
            message: 'PB Advantage Benefits',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: '3',
                pageId: '',
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=10`,
                rediectUrl:
                  `${originUrl}/health-insurance/buy-insurance/?utm_source=homepage&utm_medium=icon&utm_campaign=internal`,
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
          },
          {
            key: 3,
            imageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/term-insurance-mobile-app.svg',
            darkImageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/term-insurance-mobile-app.svg',
            altText: 'Term Insurance',
            label: 'Term Life',
            message: 'Instant Issuance',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: '5',
                pageId: '',
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=7`,
                rediectUrl:
                  `${originUrl}/term-insurance/buy-insurance/?utm_source=homepage&utm_medium=icon&utm_campaign=internal`,
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
          },
          {
            key: 4,
            imageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/travel-insurance-mobile-app.svg',
            darkImageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/travel-insurance-mobile-app.svg',
            altText: 'Travel Insurance',
            label: 'Travel Insurance',
            message: 'Instant Policy',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: '2',
                pageId: '',
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=8`,
                rediectUrl:
                  `${originUrl}/travel-insurance/buy-insurance/?utm_source=homepage&utm_medium=icon&utm_campaign=internal`,
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
          },
          {
            key: 5,
            imageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/invest-insurance-mobile-app.svg',
            darkImageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/invest-insurance-mobile-app.svg',
            altText: 'Investment',
            label: 'Investment and Life Plans',
            message: 'In-Built Life Cover',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: '4',
                pageId: '',
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=7`,
                rediectUrl:
                  `${originUrl}/investment-plans/?utm_source=homepage&utm_medium=icon&utm_campaign=internal`,
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
          },
          {
            key: 6,
            imageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/home-insurance-mobile-app.svg',
            darkImageUrl:
              'https://cdn.policybazaar.ae/pbuae/images/home-insurance-mobile-app.svg',
            altText: 'Home Insurance',
            label: 'Home Insurance',
            message: null,
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: '14',
                pageId: '',
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=3`,
                rediectUrl:
                  `${originUrl}/home-insurance/buy-insurance/?utm_source=homepage&utm_medium=icon&utm_campaign=internal`,
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
          },
          // {
          //   key: 7,
          //   imageUrl:
          //     'https://cdn.policybazaar.ae/pbuae/images/bike-insurance-mobile-app.svg',
          //   darkImageUrl:
          //     'https://cdn.policybazaar.ae/pbuae/images/bike-insurance-mobile-app.svg',
          //   altText: 'Bike Insurance',
          //   label: 'Bike Insurance',
          //   message: null,
          //   next: {
          //     type: 'STEP',
          //     params: [],
          //     headers: {
          //       countryProductID: '6',
          //       pageId: '',
          //     },
          //     config: {
          //       url: `${apiUrl}/user/screen/1?type=2`,
          //       rediectUrl:
          //         `${originUrl}/bike-insurance/?utm_source=homepage&utm_medium=icon&utm_campaign=internal`,
          //       origin: `${originUrl}/`,
          //       name: 'questioncontainer',
          //     },
          //   },
          // },
        ],
      },
      {
        type: 'SLIDER',
        key: 4,
        label: 'Deals for you',
        content: [
          {
            key: 0,
            imageUrl:
              'https://cdn.policybazaar.ae/common/bannerImages/health300123.png',
            altText: 'Health Insurance',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: 3,
                pageId: 1,
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=6`,
                rediectUrl: '',
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
            events: [
              {
                category: '',
                action: '',
                label: '',
                params: [],
                eventAction: 'CLICK',
              },
            ],
          },
          {
            key: 1,
            imageUrl:
              'https://cdn.policybazaar.ae/common/bannerImages/travel300123.png',
            altText: 'Travel Insurance',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: 2,
                pageId: 1,
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=2`,
                rediectUrl: '',
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
            events: [
              {
                category: '',
                action: '',
                label: '',
                params: [],
                eventAction: 'CLICK',
              },
            ],
          },
          {
            key: 2,
            imageUrl:
              'https://cdn.policybazaar.ae/common/bannerImages/term300123.png',
            altText: 'Term Insurance',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: 5,
                pageId: 1,
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=2`,
                rediectUrl: '',
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
            events: [
              {
                category: '',
                action: '',
                label: '',
                params: [],
                eventAction: 'CLICK',
              },
            ],
          },
          {
            key: 3,
            imageUrl:
              'https://cdn.policybazaar.ae/common/bannerImages/car2-home110522.png',
            altText: 'Car Insurance',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: 1,
                pageId: 1,
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=6`,
                rediectUrl: '',
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
            events: [
              {
                category: '',
                action: '',
                label: '',
                params: [],
                eventAction: 'CLICK',
              },
            ],
          },
          {
            key: 4,
            imageUrl:
              'https://cdn.policybazaar.ae/common/bannerImages/carNonGcc300123.png',
            altText: 'Car Insurance',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: 1,
                pageId: 1,
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=6`,
                rediectUrl: '',
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
            events: [
              {
                category: '',
                action: '',
                label: '',
                params: [],
                eventAction: 'CLICK',
              },
            ],
          },
          {
            key: 5,
            imageUrl:
              'https://cdn.policybazaar.ae/common/bannerImages/car300123.png',
            altText: 'Car Insurance',
            next: {
              type: 'STEP',
              params: [],
              headers: {
                countryProductID: 1,
                pageId: 1,
              },
              config: {
                url: `${apiUrl}/user/screen/1?type=6`,
                rediectUrl: '',
                origin: `${originUrl}/`,
                name: 'questioncontainer',
              },
            },
            events: [
              {
                category: '',
                action: '',
                label: '',
                params: [],
                eventAction: 'CLICK',
              },
            ],
          },
        ],
      },
      {
        type: 'REVIEWS',
        key: 5,
        label: 'Customer Reviews',
      },
      {
        type: 'PARTNERS',
        key: 6,
        label: 'Insurance partner',
      },
    ],
    footer: {
      label: 'Get\nin Touch',
      text: 'Please feel free to send us an email or call us for any concerns that you may have. We will always be happy to assist you.',
      backgroundImageUrl:
        'https://cdn.policybazaar.ae/pbuae/images/footer-background-mobile-app.png',
      content: [
        {
          type: 'email',
          imageUrl:
            'https://cdn.policybazaar.ae/pbuae/images/email-mobile-app.png',
          title: 'Email',
          emailId: 'communication@policybazaar.ae',
          text: 'communication@policybazaar.ae',
          description: '',
        },
        {
          type: 'call',
          imageUrl:
            'https://cdn.policybazaar.ae/pbuae/images/call-mobile-app.png',
          title: 'Call',
          number: '+971800800001',
          text: '800 800 001',
        },
        {
          type: 'chat',
          imageUrl:
            'https://cdn.policybazaar.ae/pbuae/images/whatsapp-mobile-app.png',
          title: 'Chat on WhatsApp',
          number: '971561454543',
          text: '056 145 4543',
          message: 'Hi',
        },
        {
          type: 'query',
          imageUrl:
            'https://cdn.policybazaar.ae/pbuae/images/question-mark-mobile-app.png',
          title: 'For any complaint or concern you can ',
          linkText: 'Raise your query here.',
        },
        {
          type: 'working_time',
          imageUrl: '',
          title: 'Working hours: 8 AM - 8 PM GST (Mon-Sun)',
        },
      ],
    },
    bottomTabs: {
      label: '',
      backgroundImageUrl: '',
      content: [
        {
          key: 1,
          iconUrl:
            'https://cdn.policybazaar.ae/pbuae/images/home-mobile-app.svg',
          iconActiveUrl:
            'https://cdn.policybazaar.ae/pbuae/images/home-active-tab-mobile-app.svg',
          isActive: true,
          iconTitle: 'Home',
          next: {
            type: 'STEP',
            params: [],
            headers: {
              countryProductID: '',
              pageId: '',
            },
            config: {
              url: '',
              origin: '',
              name: 'home',
            },
          },
        },
        {
          key: 2,
          iconUrl:
            'https://cdn.policybazaar.ae/pbuae/images/policies-mobile-app.svg',
          iconActiveUrl:
            'https://cdn.policybazaar.ae/pbuae/images/policies-mobile-app-active.svg',
          isActive: true,
          iconTitle: 'Policies',
          next: {
            type: 'STEP',
            params: [],
            headers: {
              countryProductID: '',
              pageId: '',
            },
            config: {
              url: '',
              origin: '',
              name: 'policies',
            },
          },
        },
        {
          key: 3,
          iconUrl:
            'https://cdn.policybazaar.ae/pbuae/images/queries-mobile-app.svg',
          iconActiveUrl:
            'https://cdn.policybazaar.ae/pbuae/images/queries-mobile-app-active.svg',
          isActive: true,
          iconTitle: 'Support',
          next: {
            type: 'STEP',
            params: [],
            headers: {
              countryProductID: '',
              pageId: '',
            },
            config: {
              url: '',
              origin: '',
              name: 'queries',
            },
          },
        },
        {
          key: 4,
          iconUrl:
            'https://cdn.policybazaar.ae/pbuae/images/account-mobile-app.svg',
          iconActiveUrl:
            'https://cdn.policybazaar.ae/pbuae/images/account-mobile-app-active.svg',
          isActive: true,
          iconTitle: 'Account',
          next: {
            type: 'STEP',
            params: [],
            headers: {
              countryProductID: '',
              pageId: '',
            },
            config: {
              url: '',
              origin: '',
              name: 'account',
            },
          },
        },
      ],
    },
    whyToBuy: {
      label: 'Why to buy from Policybazaar UAE',
      content: [
        {
          id: 1,
          text1: 'Unbiased Advice',
          text2: 'Relax while the experts plan',
          img: 'https://cdn.policybazaar.ae/pbuae/images/comparison-mobile-app.png',
        },
        {
          id: 2,
          text1: 'Excellent Support',
          text2: 'We go the extra mile to assist you',
          img: 'https://cdn.policybazaar.ae/pbuae/images/customer-mobile-app.png',
        },
        {
          id: 3,
          text1: 'Outstanding Offers',
          text2: 'Exclusively here, for you',
          img: 'https://cdn.policybazaar.ae/pbuae/images/gift-mobile-app.png',
        },
        {
          id: 4,
          text1: 'Recognised Excellence',
          text2: "Best Brands of UAE'21, & more",
          img: 'https://cdn.policybazaar.ae/pbuae/images/trophy-mobile-app.png',
        },
        {
          id: 5,
          text1: 'Just Click',
          text2: 'To explore, compare & buy',
          img: 'https://cdn.policybazaar.ae/pbuae/images/touch-screen-mobile-app.png',
        },
        {
          id: 6,
          text1: 'Educating Customers',
          text2: 'with the latest industry updates',
          img: 'https://cdn.policybazaar.ae/pbuae/images/guru-mobile-app.png',
        },
      ],
    },
    insurePartner: {
      label: 'Our Insurance Partners',
      content: [
        {
          id: 0,
          name: 'logos sukoon-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/sukoon-insurance-mobile-app.png',
        },
        {
          id: 1,
          name: 'logos oriental-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/oriental-insurance-mobile-app.png',
        },
        {
          id: 2,
          name: 'logos salama-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/salama-insurance-mobile-app.png',
        },
        {
          id: 3,
          name: 'logos tokio-marine',
          url: 'https://cdn.policybazaar.ae/pbuae/images/tokio-marine-insurance-mobile-app.png',
        },
        {
          id: 4,
          name: 'logos dubai-national',
          url: 'https://cdn.policybazaar.ae/pbuae/images/dubai-national-insurance-mobile-app.png',
        },
        {
          id: 5,
          name: 'logos qatar-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/qatar-insurance-mobile-app.png',
        },
        {
          id: 6,
          name: 'logo lic-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/lic-insurance-mobile-app.png',
        },
        {
          id: 7,
          name: 'logos watania-takaful',
          url: 'https://cdn.policybazaar.ae/pbuae/images/watania-takaful-mobile-app.png',
        },
        {
          id: 8,
          name: 'logos rak-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/rak-insurance-mobile-app.png',
        },
        {
          id: 9,
          name: 'logos metlife-health-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/metlife-health-insurance-mobile-app.png',
        },
        {
          id: 10,
          name: 'logos arabia-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/arabia-insurance-mobile-app.png',
        },
        {
          id: 11,
          name: 'logos dubai-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/dubai-insurance-mobile-app.png',
        },
        {
          id: 12,
          name: 'logos alwathba-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/alwathba-insurance-mobile-app.png',
        },
        {
          id: 13,
          name: 'logos fidelity-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/fidelity-insurance-mobile-app.png',
        },
        {
          id: 14,
          name: 'logos alliance-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/alliance-insurance-mobile-app.png',
        },
        {
          id: 15,
          name: 'logos allianze-health-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/allianze-health-insurance-mobile-app.png',
        },
        {
          id: 16,
          name: 'logos adnic-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/adnic-insurance-mobile-app.png',
        },
        {
          id: 17,
          name: 'logos adamjee-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/adamjee-insurance-mobile-app.png',
        },
        {
          id: 18,
          name: 'logos alsagar-insurance',
          url: 'https://cdn.policybazaar.ae/pbuae/images/alsagar-insurance-mobile-app.png',
        },
      ],
    },
    googleReview: {
      rating: '4.6',
      reviewCount: '18000+',
    },
    testimonials: [
      {
        key: 1,
        imageUrl:
          'https://cdn.policybazaar.ae/common/testimonials/nivin+m+babu.png',
        name: 'Nivin M. Babu',
        desc: 'Really appreciate the team help for getting me a good and reasonable car insurance. Thank you policy bazaar.',
      },
      {
        key: 2,
        imageUrl:
          'https://cdn.policybazaar.ae/common/testimonials/ahmed-elkhodiry.png',
        name: 'Ahmed Elkhodiry',
        desc: 'Very quick and efficient service, I got my car insurance in less than an hour. Team was very helpful! Thanks!',
      },
      {
        key: 3,
        imageUrl:
          'https://cdn.policybazaar.ae/common/testimonials/sajan+george.png',
        name: 'Sajan George',
        desc: "Thanks to the team for their great support! Was in a race against time to get my vehicle renewed and they were able to clarify all my queries and the Team finalized all in a day's time. Much appreciated!",
      },
      {
        key: 4,
        imageUrl:
          'https://cdn.policybazaar.ae/common/testimonials/Mary+P.png',
        name: 'Mary Paulose',
        desc: "Great and fast-track customer service by Policybazaar. There's a reason I come back to them every year for my car insurance. Everything was done in a breeze and they give best rates in the market. Stellar service by the team, thank you again.",
      },
      {
        key: 5,
        imageUrl:
          'https://cdn.policybazaar.ae/common/testimonials/Danish+m.png',
        name: 'Danish Munawar',
        desc: 'Professional staff, reasonable price and fast service. Policybazaar team, thank you for making it quick and easy.',
      },
      {
        key: 6,
        imageUrl:
          'https://cdn.policybazaar.ae/common/testimonials/syed+shabir.png',
        name: 'SYED SHABBIR ALAM',
        desc: 'Very Professional team and they will help you with all your queries and will provide you the best service, highly recommended 👍🙏',
      },
      {
        key: 7,
        imageUrl:
          'https://cdn.policybazaar.ae/common/testimonials/aleksandar.png',
        name: 'Aleksandar Bošković',
        desc: 'Online car insurance policy done within 2 minutes only. Very helpful and responsive staff! Strongly recommend! Big thanks to the team!',
      },
      {
        key: 8,
        imageUrl:
          'https://cdn.policybazaar.ae/common/testimonials/abi+john.png',
        name: 'Abi John',
        desc: 'It was a seamless experience, got it on the same day. The team helped me a lot to fast track the process, they were truly professional. Kudos to them and the team. Good job guys.',
      },
      {
        key: 9,
        imageUrl:
          'https://cdn.policybazaar.ae/common/testimonials/khaled-mohamed.png',
        name: 'Khaled Mohamed',
        desc: 'Good Experience with the team they helped me very well and they were so helpful to do it in an appropriate time.',
      },
      {
        key: 10,
        imageUrl:
          'https://cdn.policybazaar.ae/common/testimonials/Celal+agmil.png',
        name: 'Celal Agmil',
        desc: 'Quick response and good service. Thanks to the team, they were really helpful.',
      },
      {
        key: 11,
        imageUrl:
          'https://cdn.policybazaar.ae/common/testimonials/mohammed+kiswani.png',
        name: 'Mohammed Kiswani',
        desc: 'Team was very responsive and professional, I advise you to deal with them they will get the best deal for you in a timely manner!',
      },
      {
        key: 12,
        imageUrl:
          'https://cdn.policybazaar.ae/common/testimonials/venkatesh.png',
        name: 'Venkatesh Venkatraman',
        desc: 'Had interacted with Policybazaar for my car insurance. They are very professional and prompt.',
      },
    ],
    whyBuy: {
      journey_element: {
        coverImgUrl: 'https://cdn.policybazaar.ae/pbuae/images/icon-man.svg',
        features: [
          {
            id: '1',
            title:
              '<span>Buy any insurance</span><span>on Policybazaar.ae</span>',
            img: 'https://cdn.policybazaar.ae/pbuae/images/check-shield.svg',
          },
          {
            id: '2',
            title:
              '<span>Get access to wide range of deals</span><span>and discounts from top partners</span>',
            img: 'https://cdn.policybazaar.ae/pbuae/images/gift-card-icon.svg',
          },
          {
            id: '3',
            title:
              "<span>Visit partner's website</span><span>&amp; avail the offer</span>",
            img: 'https://cdn.policybazaar.ae/pbuae/images/visit-icon.svg',
          },
        ],
      },
      offers: [],
      data: [
        {
          type: 'savingCare',
          text: 'Savings',
          category: 'life_style',
          saving: '10000',
          logo: 'https://cdn.policybazaar.ae/common/images/WhyBuy/saving-care.jpg',
          altText: 'Savings',
          isExclusive: '1',
          isTopBrand: '0',
          description:
            'Savings is an app-based membership program that helps customers save across 3,500+ online and offline merchants.',
          details: [
            {
              type: 'offers_details',
              title: 'Offers Details',
              content: [
                'Download the app and activate the promo code to access offers across 1,000+ online and offline merchants for 3 months',
              ],
            },
            {
              type: 'offers_details',
              title: 'Terms And Conditions',
              content: [
                'Offer validity period: 1st April 2022 - 31st May 2023',
                'Unique promo code will be provided',
                'Promo code can be applied only once',
              ],
            },
            {
              type: 'how_to_avail',
              title: 'How to Avail the Offer?',
              content: [
                'Download Saving Care app',
                'Apply the unique promo code provided',
                'Access the offers for 3 months',
              ],
            },
          ],
        },
      ],
    },
  },
};

