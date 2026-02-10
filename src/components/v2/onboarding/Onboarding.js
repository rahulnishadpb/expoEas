import { useMemo, useState, useEffect } from "react";
import { useSelector } from "react-redux";
import createStyles from './style';
import { Text, TouchableOpacity, View, Dimensions, Pressable } from "react-native";
import {SafeAreaView} from 'react-native-safe-area-context';
import { SvgUri } from "react-native-svg";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from "@react-navigation/native";
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import CircularProgressBar from "./CircularProgress";
import { WebEngageManager } from "../../../config/analytics/WebEngageManager";
import RouteKeys from "../../../utilities/keys/RouteKeys";

const { width } = Dimensions.get('window');
const PROGRESS_DURATION_INTERVAL = 40;

const onboardingScreenData = [
    {
        imageUrl: 'https://cdn.policybazaar.ae/pbuae/images/onboarding3-mobile-app.svg',
        title: 'Insurance,\nMade Easy!',
        description: 'Compare, choose, and buy the best plans instantly from top insurers.'
    },
    {
        imageUrl: 'https://cdn.policybazaar.ae/pbuae/images/onboarding2-mobile-app.svg',
        title: 'Your Claims, Our \nCommitment',
        description: "We're here to guide you through every step of the claims process."
    },
    {
        imageUrl: 'https://cdn.policybazaar.ae/pbuae/images/onboarding1-mobile-app.svg',
        title: 'All Your Policies, \nOne Tap Away',
        description: 'Access your policies, track claims, and manage everything easily'
    }
];

const Onboarding = () => {
    const style = useMemo(() => createStyles(), []);
    const [screenIndex, setScreenIndex] = useState(0);
    const navigation = useNavigation();
    const translateX = useSharedValue(0);
    const [circlePercentage, setCirclePercentage] = useState(0);
    const [intervalTimer, setIntervalTimer] = useState();

    useEffect(() => {
        const timer = setInterval(() => {
            setCirclePercentage(prev => (prev + 1) % 100);
        }, PROGRESS_DURATION_INTERVAL);
        setIntervalTimer(timer);
        const res = WebEngageManager();
        res?.OnboardingScreenViewed();
        return () => clearInterval(intervalTimer);
    }, [])

    useEffect(() => {
        if(circlePercentage == 99){
            nextSlideHandler();
        }
    }, [circlePercentage]);

    const nextSlideHandler = () => {
        const res = WebEngageManager();
        res?.OnboardingScreenArrowClicked();
        if (screenIndex < onboardingScreenData.length - 1) {
            setScreenIndex(prev => prev + 1);
            pressInHandler();
            setCirclePercentage(0);
            pressOutHandler();
            translateX.value = withSpring(-width * (screenIndex + 1), { damping: 15, stiffness: 90 });
        } else {
            skipHandler();
        }
    };

    const skipHandler = () => {
        const res = WebEngageManager();
        res?.OnboardingScreenSkip();
        navigation.reset({
            index: 0,
            routes: [{ name: RouteKeys.LOGIN }],
        });
    };

    const pressInHandler = () => {
        clearInterval(intervalTimer);
    }

    const pressOutHandler = () => {
        const timer = setInterval(() => {
            setCirclePercentage(prev => (prev + 1) % 100);
        }, PROGRESS_DURATION_INTERVAL);
        setIntervalTimer(timer);
    }

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }]
    }));

    return (
        <SafeAreaView style={style.container}>
                <View style={style.contentBox}>
                    <Animated.View style={[{ flexDirection: 'row', width: width }, animatedStyle]}>
                        {onboardingScreenData.map((screen, index) => (
                        <Pressable key={index} onPressIn={pressInHandler} onPressOut={pressOutHandler}>
                            <View key={index} style={{ width, alignItems: 'center', paddingHorizontal: 20 }}>
                                <SvgUri style={style.banner} uri={screen.imageUrl} />
                                <Text style={style.titletext}>
                                    {screen.title}
                                </Text>
                                <Text style={style.desciptionText}>
                                    {screen.description}
                                </Text>
                            </View>
                        </Pressable>
                        ))}
                    </Animated.View>
                </View>
                
                <View style={style.buttonContainer}>
                    {screenIndex != onboardingScreenData.length-1 ? <TouchableOpacity onPress={skipHandler}>
                        <Text style={{ fontSize: 16, fontWeight: '400', color: '#2D2B2E', lineHeight: 22 }}>Skip</Text>
                    </TouchableOpacity> : <View></View>}

                    <TouchableOpacity onPress={nextSlideHandler} activeOpacity={0.7}>
                        <View style={style.rightArrowContainer}>
                        <CircularProgressBar
                            progress={circlePercentage} // Progress value (0 to 100)
                            radius={31} // Radius of the circle
                            strokeWidth={3} // Width of the progress bar
                            bgColor="#ECEBF0" // Background color of the circle
                            progressColor="#0065FF" // Color of the progress bar
                            textColor="#3498db" // Color of the progress text
                            textSize={4} // Size of the progress text
                        />
                            <View style={style.rightArrow}>
                                <FontAwesome name="angle-right" size={30} color="#0065FF" />
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
        </SafeAreaView>
    );
};

export default Onboarding;