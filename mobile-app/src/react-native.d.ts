declare module 'react-native' {
  import * as React from 'react';

  export interface StyleProp<T> {
    [key: string]: any;
  }

  export const View: React.ComponentType<any>;
  export const Text: React.ComponentType<any>;
  export const Image: React.ComponentType<any>;
  export const TextInput: React.ComponentType<any>;
  export const ScrollView: React.ComponentType<any>;
  export const TouchableOpacity: React.ComponentType<any>;
  export const SafeAreaView: React.ComponentType<any>;
  export const StatusBar: React.ComponentType<any>;
  export const Modal: React.ComponentType<any>;
  export const FlatList: React.ComponentType<any>;
  export const ActivityIndicator: React.ComponentType<any>;

  export const StyleSheet: {
    create<T extends Record<string, any>>(styles: T): T;
  };

  export const Linking: {
    openURL(url: string): Promise<any>;
    canOpenURL(url: string): Promise<boolean>;
  };

  export const Share: {
    share(content: { message?: string; title?: string; url?: string }): Promise<any>;
  };

  export const Platform: {
    OS: 'ios' | 'android' | 'web';
    select<T>(specifics: { ios?: T; android?: T; web?: T; default?: T }): T;
  };
}


declare module 'lucide-react';
declare function alert(message?: any): void;
declare var window: any;
