import React, { useEffect } from "react";
import { Text, View, Dimensions, TouchableOpacity } from "react-native";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    interpolate,
    Extrapolation,
    withSequence,
    withDelay,
    runOnJS
} from "react-native-reanimated";
import { useNavigation } from "@react-navigation/native";
import { TitleText } from "./TitleText";
import { styles as globalStyles } from "../styles";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

const ATTRIBUTES = [
    "loves music & art",
    "Values alone time",
    "dealing with family stuff",
    "new to the city",
    "looking for a mentor",
    "interested in art",
];

// --- Tweakable Parameters ---
const MIN_API_DURATION = 5000; // Minimum time before finishing
const PILL_STAY_DURATION = 1000; // Time each pill stays in center
const PILL_TRANSITION_DURATION = 300; // Time to transition between pills
const PILL_HEIGHT = 60;
const PILL_GAP = 12;
const PROGRESS_BAR_WIDTH_PERCENT = 70;
// -----------------------------

export function MatchingAnimation() {
    const navigation = useNavigation<any>();
    const progress = useSharedValue(0.25); // Start at 25%
    const pillIndex = useSharedValue(0);

    const checkCompletion = () => {
        // Navigation will happen when carousel finishes, 
        // ensuring it lasts long enough.
        navigation.navigate("MentorMatchScreen");
    };

    const startProgressBar = () => {
        progress.value = 0.25;

        // Total carousel time is approx 7.5s (6 stays + 5 transitions)
        // We divide the remaining 75% progress into chunks
        // Steps: 25% (start) -> pause 1.5s -> 40% (0.8s) -> pause 2s -> 86% (1.5s) -> pause 1s -> 100% (0.7s)

        progress.value = withSequence(
            withDelay(1500, withTiming(0.40, { duration: 800 })),
            withDelay(2000, withTiming(0.86, { duration: 1500 })),
            withDelay(1000, withTiming(1.0, { duration: 700 }, (finished) => {
                if (finished) {
                    runOnJS(checkCompletion)();
                }
            }))
        );
    };

    const startCarousel = () => {
        pillIndex.value = 0;
        let sequence = [];
        for (let i = 1; i < ATTRIBUTES.length; i++) {
            sequence.push(withDelay(PILL_STAY_DURATION, withTiming(i, { duration: PILL_TRANSITION_DURATION })));
        }

        // Add final stay for the last pill
        sequence.push(withDelay(PILL_STAY_DURATION, withTiming(ATTRIBUTES.length - 1, { duration: 0 })));

        pillIndex.value = withSequence(...sequence as any);
    };

    const startAll = () => {
        startProgressBar();
        startCarousel();
    };

    useEffect(() => {
        startAll();
    }, []);

    const progressStyle = useAnimatedStyle(() => ({
        width: `${progress.value * 100}%`,
    }));

    return (
        <View style={{
            flex: 1,
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: '#F9F8F6',
            zIndex: 1000,
            padding: globalStyles.gutter
        }}>
            {/* Header Section */}
            <View style={{ height: 200, alignItems: 'center', paddingTop: 40 }}>
                {/* Progress Bar Container */}
                <View style={{
                    width: `${PROGRESS_BAR_WIDTH_PERCENT}%`,
                    height: 6,
                    backgroundColor: '#E5E0D8',
                    borderRadius: 3,
                    overflow: 'hidden',
                    marginVertical: 30
                }}>
                    <Animated.View style={[{
                        height: "100%",
                        backgroundColor: '#000000',
                    }, progressStyle]} />
                </View>
                <TitleText text="Just a moment while we find your match..." />
            </View>

            {/* Carousel Section */}
            <View style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden',
                width: '100%',
            }}>
                <View style={{ width: 300, height: PILL_HEIGHT, justifyContent: 'center', alignItems: 'center' }}>
                    {ATTRIBUTES.map((attribute, index) => {
                        const animatedStyle = useAnimatedStyle(() => {
                            const distance = pillIndex.value - index;

                            // Vertical translation
                            const translateY = -distance * (PILL_HEIGHT + PILL_GAP);

                            // Opacity logic: 1 at center, 0.3 within 2 spaces, 0 beyond 3 spaces
                            const opacity = interpolate(
                                Math.abs(distance),
                                [0, 0.5, 1, 2, 3],
                                [1, 0.3, 0.3, 0.3, 0],
                                Extrapolation.CLAMP
                            );

                            // Subtle scale effect
                            const scale = interpolate(
                                Math.abs(distance),
                                [0, 1],
                                [1, 0.9],
                                Extrapolation.CLAMP
                            );

                            return {
                                width: 300,
                                position: 'absolute',
                                transform: [{ translateY }, { scale }],
                                opacity,
                            };
                        });

                        return (
                            <Animated.View
                                key={`${attribute}-${index}`}
                                style={[{
                                    width: 300,
                                    height: PILL_HEIGHT,
                                    paddingHorizontal: 20,
                                    borderRadius: PILL_HEIGHT / 2,
                                    backgroundColor: 'white',
                                    shadowColor: "#000",
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.1,
                                    shadowRadius: 10,
                                    elevation: 5,
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }, animatedStyle]}
                            >
                                <Text style={{
                                    fontSize: 18,
                                    fontWeight: '500',
                                    color: '#333',
                                    textAlign: 'center'
                                }}>
                                    {attribute}
                                </Text>
                            </Animated.View>
                        );
                    })}
                </View>
            </View>

            {/* Debug Restart Button */}
            <View style={{
                position: 'absolute',
                bottom: 30,
                right: 30,
            }}>
                <TouchableOpacity
                    onPress={startAll}
                    style={{
                        backgroundColor: '#333',
                        paddingHorizontal: 16,
                        paddingVertical: 10,
                        borderRadius: 20,
                    }}
                >
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>Restart</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = {
    container: {
        flex: 1,
    }
};
