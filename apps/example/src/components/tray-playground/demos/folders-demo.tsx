import { useState, type ReactNode } from 'react';
import {
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Tray, useTray } from 'morphlet';

import { SymbolView, type SFSymbol } from '../../symbol-view';
import {
  PillButton,
  PlaygroundTrayHeader,
  playgroundTrayStyles as s,
} from '../playground-tray-parts';
import { playgroundColors, playgroundType } from '../playground.theme';

interface IFolder {
  id: number;
  name: string;
  color: string;
}

const COLORS = ['#7C9CF5', '#2EC4A6', '#FF9F43', '#F56A8A', '#A67CF5'];

const INITIAL_FOLDERS: IFolder[] = [
  { id: 0, name: 'Quick Interactions', color: COLORS[0]! },
  { id: 1, name: 'Fonts', color: COLORS[1]! },
];

export function FoldersDemo() {
  const [folders, setFolders] = useState(INITIAL_FOLDERS);
  const [selected, setSelected] = useState<number[]>([]);

  const toggle = (id: number) =>
    setSelected((current) =>
      current.includes(id)
        ? current.filter((other) => other !== id)
        : [...current, id]
    );

  const create = (name: string) => {
    const id = folders.length;
    setFolders([...folders, { id, name, color: COLORS[id % COLORS.length]! }]);
    setSelected([...selected, id]);
  };

  return (
    <>
      <PlaygroundTrayHeader
        views={{
          folders: { title: 'Add to Folder' },
          new: { title: 'New Folder' },
        }}
      />
      <Tray.Body>
        <Tray.View name="folders">
          <FoldersView
            folders={folders}
            selected={selected}
            onToggle={toggle}
          />
        </Tray.View>
        <Tray.View name="new">
          <NewFolderView onCreate={create} />
        </Tray.View>
      </Tray.Body>
    </>
  );
}

interface IFoldersViewProps {
  folders: IFolder[];
  selected: number[];
  onToggle: (id: number) => void;
}

function FoldersView({ folders, selected, onToggle }: IFoldersViewProps) {
  const { setView } = useTray();

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.list}>
      <FolderRow
        icon="plus"
        title="Create new folder"
        subtitle="Organise your bookmarks"
        onPress={() => setView('new')}
      >
        <SymbolView
          name="chevron.right"
          size={12}
          weight="semibold"
          tintColor={playgroundColors.label}
        />
      </FolderRow>

      {folders.map((folder) => {
        const isSelected = selected.includes(folder.id);
        return (
          <FolderRow
            key={folder.id}
            icon="bookmark.fill"
            color={folder.color}
            title={folder.name}
            checked={isSelected}
            onPress={() => onToggle(folder.id)}
          >
            <Tray.Morph value={isSelected} transition="scale">
              <View style={[styles.box, isSelected && styles.boxSelected]}>
                {isSelected && (
                  <SymbolView
                    name="checkmark"
                    size={11}
                    weight="bold"
                    tintColor={playgroundColors.inverse}
                  />
                )}
              </View>
            </Tray.Morph>
          </FolderRow>
        );
      })}
    </ScrollView>
  );
}

interface IFolderRowProps {
  icon: SFSymbol;
  color?: string;
  title: string;
  subtitle?: string;
  checked?: boolean;
  onPress: () => void;
  children: ReactNode;
}

function FolderRow({
  icon,
  color,
  title,
  subtitle,
  checked,
  onPress,
  children,
}: IFolderRowProps) {
  return (
    <Pressable
      accessibilityRole={checked === undefined ? 'button' : 'checkbox'}
      accessibilityState={checked === undefined ? undefined : { checked }}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <View style={[styles.tile, !!color && { backgroundColor: color }]}>
        <SymbolView
          name={icon}
          size={17}
          weight="semibold"
          tintColor={color ? playgroundColors.inverse : playgroundColors.text}
        />
      </View>
      <View style={styles.rowText}>
        <Text style={[playgroundType.value, styles.text]} numberOfLines={1}>
          {title}
        </Text>
        {!!subtitle && (
          <Text style={[playgroundType.caption, styles.muted]}>{subtitle}</Text>
        )}
      </View>
      {children}
    </Pressable>
  );
}

function NewFolderView({ onCreate }: { onCreate: (name: string) => void }) {
  const { goBack } = useTray();
  const [name, setName] = useState('');
  const trimmed = name.trim();

  const submit = () => {
    if (!trimmed) return;
    Keyboard.dismiss();
    onCreate(trimmed);
    goBack();
  };

  return (
    <View style={s.page}>
      <Tray.Description style={s.description}>
        Create a new folder to organise your bookmarks, you can edit this later.
      </Tray.Description>
      <TextInput
        autoFocus
        value={name}
        onChangeText={setName}
        placeholder="Folder name"
        placeholderTextColor={playgroundColors.label}
        selectionColor={playgroundColors.accent}
        maxLength={40}
        returnKeyType="done"
        submitBehavior="submit"
        onSubmitEditing={submit}
        style={styles.input}
      />
      <PillButton
        label="Create Folder"
        variant={trimmed ? 'primary' : 'secondary'}
        onPress={submit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    flexShrink: 1,
  },
  list: {
    paddingBottom: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 60,
    paddingHorizontal: 20,
  },
  rowPressed: {
    backgroundColor: playgroundColors.card,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  tile: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: playgroundColors.card,
  },
  text: {
    color: playgroundColors.text,
  },
  muted: {
    color: playgroundColors.label,
  },
  box: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderCurve: 'continuous',
    borderWidth: 2,
    borderColor: playgroundColors.cardPressed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxSelected: {
    borderColor: playgroundColors.accent,
    backgroundColor: playgroundColors.accent,
  },
  input: {
    ...playgroundType.label,
    height: 54,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderCurve: 'continuous',
    color: playgroundColors.text,
    backgroundColor: playgroundColors.card,
  },
});
