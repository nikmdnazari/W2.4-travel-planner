const countries = {

  Malaysia: {
    emoji: '🇲🇾',
    fun_fact: 'Home to the highest peak in South East Asia',
  },
  Indonesia: {
    emoji: '🇮🇩',
    fun_fact: "World's largest archipelago, lots of volcanoes",
  },
  Japan: {
    emoji: '🇯🇵',
    fun_fact: 'Origin of the anime industry',
  }
};

export function getInfo(countryName) {
  return countries[countryName];
}
