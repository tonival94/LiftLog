import { NativeIcon } from '@/components/foundation/native-icon';
import { FatigueFaceId } from '@/models/fatigue-faces';
import { SetFatigue } from '@/models/session-models';
import { useAppSelector } from '@/store';
import CryIcon from '../../../../assets/icons/fatigue_cry.xml';
import GrinIcon from '../../../../assets/icons/fatigue_grin.xml';
import StrainIcon from '../../../../assets/icons/fatigue_strain.xml';
import YawnIcon from '../../../../assets/icons/fatigue_yawn.xml';
import MoodIcon from '@expo/material-symbols/mood.xml';
import CalmIcon from '@expo/material-symbols/sentiment_calm.xml';
import ContentIcon from '@expo/material-symbols/sentiment_content.xml';
import ExtremelyDissatisfiedIcon from '@expo/material-symbols/sentiment_extremely_dissatisfied.xml';
import FrustratedIcon from '@expo/material-symbols/sentiment_frustrated.xml';
import SatisfiedIcon from '@expo/material-symbols/sentiment_satisfied.xml';
import StressedIcon from '@expo/material-symbols/sentiment_stressed.xml';
import VeryDissatisfiedIcon from '@expo/material-symbols/sentiment_very_dissatisfied.xml';
import VerySatisfiedIcon from '@expo/material-symbols/sentiment_very_satisfied.xml';
import WorriedIcon from '@expo/material-symbols/sentiment_worried.xml';
import SkullIcon from '@expo/material-symbols/skull.xml';
import { ImageSourcePropType } from 'react-native';
import { SFSymbol } from 'sf-symbols-typescript';

export const fatigueFaceIcons: Record<FatigueFaceId, ImageSourcePropType> = {
  calm: CalmIcon,
  content: ContentIcon,
  yawn: YawnIcon,
  satisfied: SatisfiedIcon,
  very_satisfied: VerySatisfiedIcon,
  mood: MoodIcon,
  grin: GrinIcon,
  stressed: StressedIcon,
  frustrated: FrustratedIcon,
  worried: WorriedIcon,
  strain: StrainIcon,
  very_dissatisfied: VeryDissatisfiedIcon,
  extremely_dissatisfied: ExtremelyDissatisfiedIcon,
  skull: SkullIcon,
  cry: CryIcon,
};

const levelSystemImages: Record<SetFatigue, SFSymbol> = {
  too_easy: 'zzz',
  easy: 'face.smiling',
  moderate: 'flame',
  hard: 'bolt.heart',
};

export function FatigueFace(props: { fatigue: SetFatigue; size: number; color: string }) {
  const face = useAppSelector((s) => s.settings.fatigueFaces[props.fatigue]);
  return (
    <NativeIcon
      icon={fatigueFaceIcons[face]}
      systemImage={levelSystemImages[props.fatigue]}
      size={props.size}
      color={props.color}
    />
  );
}
