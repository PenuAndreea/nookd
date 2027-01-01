import { renderHook } from '@testing-library/react-native';
import * as ReactNative from 'react-native';

import { useColorScheme } from '../use-color-scheme.web';

describe('useColorScheme (web)', () => {
    afterEach(() => jest.restoreAllMocks());

    it('returns the device color scheme once running on the client', async () => {
        jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue('dark');

        const { result } = await renderHook(() => useColorScheme());

        expect(result.current).toBe('dark');
    });
});
