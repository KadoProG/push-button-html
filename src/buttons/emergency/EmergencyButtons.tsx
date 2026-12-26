import type { ComponentType } from 'react';
import { readOptions, type OptionValues } from '../../lib/options';
import type { PanelProps } from '../../panels';
import { EmergencyStop } from './EmergencyStop';
import { FireAlarm } from './FireAlarm';
import { EMERGENCY_OPTIONS } from './options';
import { StationStop } from './StationStop';

/** タイプごとに、押し方も鳴り方も違うので、部品ごと差し替える */
const TYPES: Record<
  OptionValues<typeof EMERGENCY_OPTIONS>['type'],
  ComponentType<PanelProps>
> = {
  fire: FireAlarm,
  estop: EmergencyStop,
  station: StationStop,
};

export function EmergencyButtons(props: PanelProps) {
  const { type } = readOptions(EMERGENCY_OPTIONS, props.options);
  const Type = TYPES[type];
  return <Type key={type} {...props} />;
}
