import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';
import { StyleSheet, Text } from 'react-native';

import { Tray } from '../../root';
import { switchViews } from '../helpers/native';

describe('Tray.Title', () => {
  it('is plain header text without a transition', () => {
    render(<Tray.Title>Hello</Tray.Title>);

    expect(switchViews()).toHaveLength(0);
    expect(screen.getByRole('header')).toHaveTextContent('Hello');
  });

  it('replaces the title when its text changes', () => {
    const { rerender } = render(
      <Tray.Title transition="shift">Add to Folder</Tray.Title>
    );
    const first = switchViews()[0]!.children[0];
    expect(switchViews()[0]!.props.transition).toBe('shift');

    rerender(<Tray.Title transition="shift">New Folder</Tray.Title>);

    expect(switchViews()[0]!.children[0]).not.toBe(first);
    expect(screen.getByRole('header')).toHaveTextContent('New Folder');
  });

  it('keeps the title mounted while its text stays the same', () => {
    const { rerender } = render(
      <Tray.Title transition="shift">
        New <Text>Folder</Text>
      </Tray.Title>
    );
    const first = switchViews()[0]!.children[0];

    rerender(
      <Tray.Title transition="shift" align="center">
        New <Text>Folder</Text>
      </Tray.Title>
    );

    expect(switchViews()[0]!.children[0]).toBe(first);
    expect(StyleSheet.flatten(switchViews()[0]!.props.style)).toMatchObject({
      alignItems: 'center',
    });
  });

  it('uses an explicit value over the text', () => {
    const { rerender } = render(
      <Tray.Title transition="shift" value="count">
        1 item
      </Tray.Title>
    );
    const first = switchViews()[0]!.children[0];

    rerender(
      <Tray.Title transition="shift" value="count">
        2 items
      </Tray.Title>
    );

    expect(switchViews()[0]!.children[0]).toBe(first);
    expect(screen.getByText('2 items')).toBeTruthy();
  });
});
