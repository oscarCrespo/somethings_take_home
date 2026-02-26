import React, { useEffect } from 'react';
import { StyleSheet, View, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Text } from '@react-navigation/elements';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
  useAnimatedScrollHandler,
  SharedValue
} from 'react-native-reanimated';
import { styles as sharedStyles } from '../../styles';

const { width, height } = Dimensions.get('window');

// --- Assets ---
const ASSETS = {
  profile: require('../../../assets/profile_pic.png'),
  moon: require('../../../assets/moon.png'),
  hearth: require('../../../assets/hearth.png'),
  music: require('../../../assets/music.png'),
  people: require('../../../assets/people.png'),
  sun: require('../../../assets/sun.png'),
  camera: require('../../../assets/camera.png'),
  bread: require('../../../assets/bread.png'),
  illus1: require('../../../assets/Illustration-1.png'),
  illus2: require('../../../assets/Illustration-2.png'),
  illus3: require('../../../assets/Illustration-3.png'),
  spotifyWidget: require('../../../assets/spotify-podcast-widget.png'),
  weekendsPhoto: require('../../../assets/my-weekends-photo.jpg'),
};


// --- Sub-components ---

const ParallaxBackground = ({ scrollY }: { scrollY: SharedValue<number> }) => {
  const illus1Style = useAnimatedStyle(() => ({
    transform: [{ translateY: scrollY.value * 0.05 }],
  }));
  const illus2Style = useAnimatedStyle(() => ({
    transform: [{ translateY: scrollY.value * 0.1 }],
  }));
  const illus3Style = useAnimatedStyle(() => ({
    transform: [{ translateY: scrollY.value * 0.08 }],
  }));


  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Animated.Image
        source={ASSETS.illus1}
        style={[styles.parallaxIllus, { top: 100, right: -100, width: 300, height: 300 }, illus1Style]}
        resizeMode="contain"
      />
      <Animated.Image
        source={ASSETS.illus2}
        style={[styles.parallaxIllus, { top: 600, left: -80, width: 250, height: 250 }, illus2Style]}
        resizeMode="contain"
      />
      <Animated.Image
        source={ASSETS.illus3}
        style={[styles.parallaxIllus, { top: 1100, right: -50, width: 280, height: 280 }, illus3Style]}
        resizeMode="contain"
      />
    </View>
  );
};

const FadeInView = ({ children, delay = 0, rotate = false }: { children: React.ReactNode, delay?: number, rotate?: boolean }) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);
  const rotation = useSharedValue(rotate ? -30 : 0);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 600 }));
    translateY.value = withDelay(delay, withTiming(0, { duration: 600, easing: Easing.out(Easing.exp) }));
    if (rotate) {
      rotation.value = withDelay(delay, withTiming(0, { duration: 800, easing: Easing.out(Easing.back(1.5)) }));
    }
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateY: translateY.value },
      { rotate: rotate ? `${rotation.value}deg` : '0deg' }
    ],
  }));

  return <Animated.View style={animatedStyle}>{children}</Animated.View>;
};

const SectionCard = ({ title, children, subtitle, containerStyle }: { title: string, children: React.ReactNode, subtitle?: string, containerStyle?: any }) => (
  <View style={[styles.card, containerStyle]}>
    <Text style={styles.cardTitle}>{title}</Text>
    {subtitle && <Text style={styles.cardSubtitle}>{subtitle}</Text>}
    {children}
  </View>
);

const Pill = ({ label, icon }: { label: string, icon?: any }) => (
  <View style={styles.pill}>
    {icon && <Image source={icon} style={styles.pillIcon} />}
    <Text style={styles.pillText}>{label}</Text>
  </View>
);

export function MentorMatchScreen() {
  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  return (
    <View style={styles.container}>
      <ParallaxBackground scrollY={scrollY} />

      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Meet Sam</Text>
          <Text style={styles.subtitle}>We think you’ll really click.</Text>
        </View>

        {/* Profile Picture */}
        <View style={styles.profileContainer}>
          <FadeInView rotate delay={200}>
            <Image source={ASSETS.profile} style={styles.profilePic} />
          </FadeInView>
        </View>

        {/* Audio Section */}
        <FadeInView delay={400}>
          <SectionCard title="Why i became a mentor...">
            <View style={styles.audioPlaceholder}>
              <View style={styles.playButton}>
                <View style={styles.playIcon} />
              </View>
              <View style={styles.waveform}>
                {[1, 0.6, 0.8, 0.4, 0.9, 0.7, 0.5, 0.8, 0.6, 0.7, 0.4, 0.9].map((h, i) => (
                  <View key={i} style={[styles.waveBar, { height: h * 20 }]} />
                ))}
              </View>
              <Text style={styles.audioTime}>0:43</Text>
            </View>
          </SectionCard>
        </FadeInView>

        {/* We both section */}
        <SectionCard title="We both...">
          <View style={styles.infoRow}>
            <Image source={ASSETS.moon} style={styles.infoIcon} />
            <Text style={styles.infoText}>Are night owls</Text>
          </View>
          <View style={styles.infoRow}>
            <Image source={ASSETS.hearth} style={styles.infoIcon} />
            <Text style={styles.infoText}>Value being in nature</Text>
          </View>
          <View style={styles.infoRow}>
            <Image source={ASSETS.music} style={styles.infoIcon} />
            <Text style={styles.infoText}>Find comfort in music</Text>
          </View>
          <View style={{ height: 10 }} />
          <View style={styles.infoRow}>
            <Image source={ASSETS.people} style={styles.infoIcon} />
            <Text style={styles.infoText}>Know what it feels like when family life is complicated</Text>
          </View>
        </SectionCard>

        {/* Working on */}
        <SectionCard title="What i’m working on...">
          <Text style={styles.bodyText}>
            Figuring out who I am, managing anxiety, and learning how to ask for help when I need it.
          </Text>
        </SectionCard>

        {/* Talk about */}
        <SectionCard title="Things we can talk about...">
          <View style={styles.pillContainer}>
            <Pill label="Photography" icon={ASSETS.camera} />
            <Pill label="Sports" icon={ASSETS.sun} />
            <Pill label="I love food / cooking" icon={ASSETS.bread} />
            <Pill label="Music" icon={ASSETS.music} />
          </View>
        </SectionCard>

        {/* Advice */}
        <SectionCard title="Advice to my younger self">
          <Text style={styles.bodyText}>
            You don’t have to look a certain way to be worthy. You already are.
          </Text>
        </SectionCard>

        {/* Listening to */}
        <SectionCard title="What i’m listening to...">
          <Image
            source={ASSETS.spotifyWidget}
            style={styles.spotifyWidgetImage}
            resizeMode="contain"
          />
        </SectionCard>

        {/* What i'm up to */}
        <SectionCard title="What i’m up to...">
          <Text style={styles.bodyText}>
            Currently in grad school, studying Psychology. trying to be a grown-up but feel like a kid!
          </Text>
        </SectionCard>

        {/* Weekends */}
        <SectionCard title="My weekends look like">
          <Text style={[styles.bodyText, { marginBottom: 12 }]}>
            There’s a trail that i absolutely love near my home!
          </Text>
          <Image
            source={ASSETS.weekendsPhoto}
            style={styles.weekendImage}
            resizeMode="cover"
          />
        </SectionCard>


        {/* Footer / Re-match */}
        <View style={styles.footer}>
          <View>
            <Text style={styles.footerTitle}>Not the right match?</Text>
            <Text style={styles.footerSubtitle}>We can find someone new</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.linkText}>Find new match</Text>
          </TouchableOpacity>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F8F3', // Light cream background from mockup
  },
  contentContainer: {
    padding: sharedStyles.gutter,
    paddingBottom: 40,
  },
  header: {
    marginTop: 40,
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profilePic: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: '#FFF',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  parallaxIllus: {
    position: 'absolute',
    opacity: 0.4,
  },
  spotifyWidgetImage: {
    width: '100%',
  },
  weekendImage: {
    width: width - sharedStyles.gutter * 2 - 32,
    height: 250,
    borderRadius: 12,
  },
  cardTitle: {

    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#777',
    marginBottom: 8,
  },
  audioPlaceholder: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF5A20', // Orange play button
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  playIcon: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 10,
    borderRightWidth: 0,
    borderBottomWidth: 6,
    borderTopWidth: 6,
    borderLeftColor: '#FFF',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
    marginLeft: 2,
  },
  waveform: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  waveBar: {
    width: 3,
    backgroundColor: '#FFDDCF',
    borderRadius: 1.5,
  },
  audioTime: {
    fontSize: 10,
    color: '#AAA',
    marginLeft: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
    tintColor: '#555',
  },
  infoText: {
    fontSize: 14,
    color: '#444',
    flex: 1,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555',
  },
  pillContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  pillIcon: {
    width: 14,
    height: 14,
    marginRight: 6,
  },
  pillText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
  spotifyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333',
    padding: 12,
    borderRadius: 12,
  },
  spotifyImage: {
    width: 50,
    height: 50,
    borderRadius: 6,
    marginRight: 12,
  },
  spotifyInfo: {
    flex: 1,
  },
  spotifyTitle: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  spotifyArtist: {
    color: '#AAA',
    fontSize: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  footerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
  },
  footerSubtitle: {
    fontSize: 12,
    color: '#888',
  },
  linkText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#000',
    textDecorationLine: 'underline',
  },
  spotifyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: 8,
    right: 8,
    opacity: 0.8,
  },
  spotifyLogoIcon: {
    width: 12,
    height: 12,
    tintColor: '#FFF',
    marginRight: 4,
  },
  spotifyLogoText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
});



