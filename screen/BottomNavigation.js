import { MaterialCommunityIcons } from '@expo/vector-icons'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import HomeScreen from './HomeScreen';
import SearchMovie from './SearchMovie';
export default function BottomNavigation() {
      const Tab = createBottomTabNavigator();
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
            </Tab.Navigator>
      )
}