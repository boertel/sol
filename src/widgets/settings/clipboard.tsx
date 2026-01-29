import { Icons } from 'assets'
import { MySwitch } from 'components/MySwitch'
import { observer } from 'mobx-react-lite'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useStore } from 'store'

export const Clipboard = observer(() => {
  const store = useStore()
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      automaticallyAdjustContentInsets
      className="flex-1 -mt-10"
      contentContainerClassName="p-5 gap-2">
      <View className="p-3 subBg gap-3 rounded-lg border border-lightBorder dark:border-darkBorder">
        <View className="flex-row items-center">
          <View className="flex-1">
            <Text className="text-sm text">Paste directly</Text>
            <Text className="text-xxs text-neutral-500 dark:text-neutral-400">
              {store.clipboard.pasteDirectly
                ? 'Pastes directly into the frontmost app'
                : 'Copies to clipboard only'}
            </Text>
          </View>
          <MySwitch
            value={store.clipboard.pasteDirectly}
            onValueChange={store.clipboard.setPasteDirectly}
          />
        </View>
        <View className="border-t border-lightBorder dark:border-darkBorder" />
        <View className="flex-row items-center">
          <View className="flex-1">
            <Text className="text-sm text">Save clipboard history</Text>
            <Text className="text-xxs text-neutral-500 dark:text-neutral-400">
              Persist clipboard history across app restarts
            </Text>
          </View>
          <MySwitch
            value={store.clipboard.saveHistory}
            onValueChange={store.clipboard.setSaveHistory}
          />
        </View>
      </View>

      <View className="p-3 subBg gap-3 rounded-lg border border-lightBorder dark:border-darkBorder">
        <View className="flex-row items-center">
          <View className="flex-1">
            <Text className="text-sm text">Clear clipboard history</Text>
            <Text className="text-xxs text-neutral-500 dark:text-neutral-400">
              {store.clipboard.items.length} items in history
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              store.clipboard.deleteAllItems()
            }}
            className="px-3 py-1.5 bg-red-500 rounded">
            <Text className="text-white text-sm">Clear</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  )
})
