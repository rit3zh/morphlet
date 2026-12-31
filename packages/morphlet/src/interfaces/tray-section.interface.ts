import type { StyleProp, TextProps, ViewProps, ViewStyle } from 'react-native';

import type { TTrayTitleAlignment } from '../types';
import type { ITrayMorphProps } from './tray-body.interface';

interface ITraySectionProps extends ViewProps {}

interface ITrayTitleProps
  extends
    TextProps,
    Partial<
      Pick<ITrayMorphProps, 'value' | 'transition' | 'duration' | 'spring'>
    > {
  align?: TTrayTitleAlignment;
  containerStyle?: StyleProp<ViewStyle>;
}

interface ITrayDescriptionProps extends TextProps {}

export type { ITraySectionProps, ITrayTitleProps, ITrayDescriptionProps };
