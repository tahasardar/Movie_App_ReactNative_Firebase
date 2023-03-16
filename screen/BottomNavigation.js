import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useContext } from 'react';
import { AddListConText } from '../store/addList-context';
import HomeScreen from './HomeScreen';
import ListedItemScreen from './ListedItemScreen';
import SearchMovie from './SearchMovie';
export default function BottomNavigation() {
      const Tab = createBottomTabNavigator();
      const ListCtx = useContext(AddListConText);
      return (
            <Tab.Navigator>
                  <Tab.Screen
                        options={{
                              headerShown: false,
                              freezeOnBlur: true,
                              tabBarStyle: {
                                    backgroundColor: '#121212',
                                    borderTopWidth: 0,

                              },
                              tabBarLabelStyle: {
                                    color: 'white',
                                    fontSize: 14,
                                    fontFamily: 'rabar',
                              },
                              tabBarLabel: "دەستپێک",
                              tabBarIcon: ({ focused }) => (
                                    <MaterialCommunityIcons
                                          name='movie'
                                          color={focused ? "red" : "white"}
                                          size={focused ? 25 : 20} />
                              ),



                        }}

                        name='Homes' component={HomeScreen} />

                  <Tab.Screen
                        options={{
                              headerShown: false,
                              freezeOnBlur: true,
                              tabBarStyle: {
                                    backgroundColor: '#121212',
                                    borderTopWidth: 0,

                              },
                              tabBarLabelStyle: {
                                    color: 'white',
                                    fontSize: 14,
                                    fontFamily: 'rabar',
                              },
                              tabBarLabel: "لێگەریان",
                              tabBarIcon: ({ focused }) => (
                                    <MaterialCommunityIcons
                                          name='text-box-search'
                                          color={focused ? "red" : "white"}
                                          size={focused ? 25 : 20} />
                              ),
                        }}
                        name='Plaayer' component={SearchMovie} />
                  <Tab.Screen



                        options={{
                              headerShown: false,
                              freezeOnBlur: true,
                              tabBarStyle: {
                                    backgroundColor: '#121212',
                                    borderTopWidth: 0,

                              },
                              tabBarLabelStyle: {
                                    color: 'white',
                                    fontSize: 14,
                                    fontFamily: 'rabar',
                              },
                              tabBarLabel: "سەیڤ",
                              tabBarBadge: ListCtx.ids.length,
                              tabBarBadgeStyle: {
                                    flex: 1,
                                    backgroundColor: 'red',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderWidth: 1,
                                    color: 'white',

                              },
                              tabBarIcon: ({ focused }) => (
                                    <MaterialIcons
                                          name='favorite'
                                          color={focused ? "red" : "white"}
                                          size={focused ? 25 : 20} />
                              ),

                        }}
                        name='list' component={ListedItemScreen} />
            </Tab.Navigator>
      )
}