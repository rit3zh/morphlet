import * as React from 'react';
import { StyleSheet, Text } from 'react-native';
import { COMPONENT_NAMES } from '../constants';
import type { ITrayTitleProps } from '../interfaces';
import { textContent } from '../utils';
import { TrayMorph } from './tray-morph';

const TrayTitle: React.FC<ITrayTitleProps> = ({
  value,
  transition,
  duration,
  spring,
  align = 'start',
  containerStyle,
  ...rest
}: ITrayTitleProps): React.JSX.Element => {
  const title = <Text accessibilityRole="header" {...rest} />;
  if (!transition) {
    return title;
  }

  return (
    <TrayMorph
      value={value ?? textContent(rest.children)}
      transition={transition}
      duration={duration}
      spring={spring}
      style={[styles[align], containerStyle]}
    >
      {title}
    </TrayMorph>
  );
};

const styles = StyleSheet.create({
  start: {
    alignItems: 'flex-start',
  },
  center: {
    alignItems: 'center',
  },
  end: {
    alignItems: 'flex-end',
  },
});

TrayTitle.displayName = COMPONENT_NAMES.TITLE;

export { TrayTitle };
