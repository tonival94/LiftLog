import { AppText } from '@/components/foundation/app-text';
import { NativeIcon } from '@/components/foundation/native-icon';
import TouchableRipple from '@/components/foundation/touchable-ripple';
import WeightFormat from '@/components/foundation/weight-format';
import { FatigueFace } from '@/components/workout/weighted/fatigue-face';
import { rounding, spacing, useAppTheme } from '@/hooks/useAppTheme';
import { useFormatDate } from '@/hooks/useFormatDate';
import { Resistance } from '@/models/blueprint-models';
import { PotentialSet, RecordedWeightedExercise, SetFatigue } from '@/models/session-models';
import { shortFormatWeightUnit } from '@/models/weight';
import { withAlpha } from '@/utils/color';
import HistoryIcon from '@expo/material-symbols/history.xml';
import { useTranslate } from '@tolgee/react';
import { View } from 'react-native';

function useFatigueColors() {
  const { colors } = useAppTheme();
  const tones: Record<SetFatigue, string> = {
    too_easy: colors.blue,
    easy: colors.green,
    moderate: colors.orange,
    hard: colors.red,
  };
  return {
    background: (fatigue: SetFatigue | undefined) =>
      fatigue === undefined ? colors.surfaceContainerHigh : withAlpha(tones[fatigue], 0.25),
    foreground: (fatigue: SetFatigue) => tones[fatigue],
  };
}

function useFatigueLabel() {
  const { t } = useTranslate();
  return (fatigue: SetFatigue | undefined) => t(`workout.set_fatigue.${fatigue ?? 'unrated'}.label`);
}

/** Each cell takes the width of the set tile above it, so the rows stay in columns as the tiles wrap. */
function cellWidth(widths: (number | undefined)[], index: number) {
  return widths[index] === undefined ? { minWidth: spacing[15] } : { width: widths[index] };
}

export function SetFatigueRow(props: {
  sets: PotentialSet[];
  widths: (number | undefined)[];
  onCycle: ((index: number) => void) | undefined;
}) {
  const { t } = useTranslate();
  const fatigueColors = useFatigueColors();
  const label = useFatigueLabel();
  return (
    <View style={{ flexDirection: 'row', gap: spacing[2], flexWrap: 'wrap', marginTop: spacing[2] }}>
      {props.sets.map((set, index) => (
        <View
          key={index}
          style={{
            ...cellWidth(props.widths, index),
            borderRadius: rounding.roundedRectangleRadius,
            overflow: 'hidden',
            backgroundColor: fatigueColors.background(set.fatigue),
          }}
        >
          <TouchableRipple
            onPress={props.onCycle && (() => props.onCycle?.(index))}
            testID="set-fatigue"
            accessibilityRole="button"
            accessibilityLabel={t('workout.set_fatigue.a11y.label', { number: index + 1, value: label(set.fatigue) })}
            style={{ height: spacing[11], alignItems: 'center', justifyContent: 'center' }}
          >
            {set.fatigue && (
              <FatigueFace fatigue={set.fatigue} size={28} color={fatigueColors.foreground(set.fatigue)} />
            )}
          </TouchableRipple>
        </View>
      ))}
    </View>
  );
}

export function PreviousSessionRow(props: {
  sets: PotentialSet[];
  widths: (number | undefined)[];
  previous: RecordedWeightedExercise | undefined;
  resistance: Resistance;
}) {
  const { t } = useTranslate();
  const { colors } = useAppTheme();
  const formatDate = useFormatDate();
  const label = useFatigueLabel();
  const fatigueColors = useFatigueColors();
  const date = props.previous?.latestTime?.toLocalDate();
  const showsWeight = props.resistance !== 'none';
  return (
    <View testID="previous-session-row">
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing[1], marginVertical: spacing[2] }}>
        <NativeIcon icon={HistoryIcon} systemImage="clock.arrow.circlepath" size={14} color={colors.onSurfaceVariant} />
        <AppText variant="labelMedium" style={{ color: colors.onSurfaceVariant }}>
          {date
            ? t('workout.previous_session.label', { date: formatDate(date, { day: 'numeric', month: 'short' }) })
            : t('workout.previous_session_none.label')}
        </AppText>
      </View>
      <View style={{ flexDirection: 'row', gap: spacing[2], flexWrap: 'wrap' }}>
        {props.sets.map((set, index) => {
          const previousSet = props.previous?.potentialSets[index];
          return (
            <View
              key={index}
              accessible
              accessibilityLabel={previousSet?.fatigue ? label(previousSet.fatigue) : undefined}
              style={{
                ...cellWidth(props.widths, index),
                minHeight: spacing[15],
                alignItems: 'center',
                justifyContent: 'center',
                gap: spacing[0.5],
                padding: spacing[1],
                borderRadius: rounding.roundedRectangleRadius,
                borderWidth: 1,
                borderStyle: 'dashed',
                borderColor: colors.outline,
              }}
            >
              {showsWeight &&
                (previousSet ? (
                  <WeightFormat
                    variant="bodyMedium"
                    color="onSurfaceVariant"
                    weight={previousSet.weight}
                    usesBodyweight={props.resistance === 'bodyweight'}
                  />
                ) : (
                  <AppText variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
                    - {shortFormatWeightUnit(set.weight.unit)}
                  </AppText>
                ))}
              {previousSet?.fatigue && (
                <View style={{ opacity: 0.75 }}>
                  <FatigueFace
                    fatigue={previousSet.fatigue}
                    size={22}
                    color={fatigueColors.foreground(previousSet.fatigue)}
                  />
                </View>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}
