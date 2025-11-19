export interface FanState {
  isOn: boolean;
  speedLevel: number; // 1 to 100
}

export interface FanProps {
  isOn: boolean;
  speedLevel: number;
}

export interface ControlPanelProps {
  isOn: boolean;
  speedLevel: number;
  onToggle: () => void;
  onSpeedChange: (speed: number) => void;
}