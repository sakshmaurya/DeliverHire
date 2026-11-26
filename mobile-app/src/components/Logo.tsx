import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  subtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', subtitle = true }) => {
  const isSm = size === 'sm';
  const isLg = size === 'lg';

  const badgeSize = isSm ? 28 : isLg ? 48 : 34;
  const triangleHeight = isSm ? 4 : isLg ? 7 : 5;
  const triangleWidth = isSm ? 7 : isLg ? 12 : 9;
  const titleSize = isSm ? 16 : isLg ? 26 : 19;
  const subSize = isSm ? 8 : isLg ? 11 : 9;

  return (
    <View style={styles.container}>
      {/* Premium Delivery Orange Badge with Play Indicator (Exact match with Website) */}
      <View
        style={[
          styles.badge,
          {
            width: badgeSize,
            height: badgeSize,
            borderRadius: isSm ? 8 : isLg ? 14 : 10,
          },
        ]}
      >
        <View
          style={[
            styles.playTriangle,
            {
              borderTopWidth: triangleHeight,
              borderBottomWidth: triangleHeight,
              borderLeftWidth: triangleWidth,
              marginLeft: isSm ? 2 : 2.5,
            },
          ]}
        />
      </View>

      {/* Typography: DeliverHire + Verified Hiring Subtitle */}
      <View style={styles.textCol}>
        <Text style={[styles.title, { fontSize: titleSize }]}>
          Deliver<Text style={styles.titleHighlight}>Hire</Text>
        </Text>
        {subtitle && (
          <Text style={[styles.subtitle, { fontSize: subSize }]}>
            VERIFIED HIRING
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    backgroundColor: '#F97316', // DeliverHire Primary Brand Orange
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FB923C',
  },
  playTriangle: {
    width: 0,
    height: 0,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: '#FFFFFF',
  },
  textCol: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  title: {
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.4,
    lineHeight: undefined,
  },
  titleHighlight: {
    color: '#F97316',
  },
  subtitle: {
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1.2,
    marginTop: 0.5,
  },
});

