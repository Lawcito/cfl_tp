import { Text, View } from "@/components/Themed";
import { Image } from "expo-image";
import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet } from "react-native";

const chuckImages = [
  "https://media.revistagq.com/photos/5e662a77f7c7d90008fcc899/16:9/w_4000,h_2250,c_limit/GettyImages-692007776.jpg",
  "https://www.ozarksfirst.com/wp-content/uploads/sites/65/2021/01/bffa689e69f048508c2d333865e136e0.jpg?w=2500&h=1440&crop=1",
  "https://www.lavanguardia.com/files/og_thumbnail/uploads/2020/03/10/5fa908e2329b4.jpeg",
  "https://cloudfront-us-east-1.images.arcpublishing.com/infobae/VW32KHIW7NAP7DFRGEL2E4SXZU.jpg",
  "https://media.losandes.com.ar/adjuntos/368/migration/resizer/v2/34ZBZILN2VBBTG63WOFXOHAAIM.jpg?auth=63903defc623dd5be465be2adb04d31a23615086f8715a8fbcc36dcf2879748f&width=1934&height=1512",
  "https://hips.hearstapps.com/hmg-prod/images/portrait-of-the-american-actor-chuck-norris-taken-in-munich-news-photo-1677161137.jpg?crop=1.00xw:0.813xh;0,0&resize=1200:*",
  "https://resizer.glanacion.com/resizer/v2/walker-texas-ranger-le-abrio-a-chuck-norris-las-PFLFZUJX4BBZPIYXH7A67J7B3U.JPG?auth=521159f50327443d1120b0741147216d3a684d221d21f675a4ece4e2ccb75b23&width=1920&height=1280&quality=70&smart=false&focal=1383,577",
  "https://vz.cnwimg.com/wp-content/uploads/2020/04/Chuck-Norris.jpg?x45160",
  "https://cdn.hobbyconsolas.com/sites/navi.axelspringer.es/public/media/image/2023/11/chuck-norris-3231330.jpg?tf=3840x",
  "https://fotografias.antena3.com/clipping/cmsimages01/2017/08/25/973DD5D3-99A6-482C-A0E4-DC72D85327D0/98.jpg?crop=920,518,x0,y0&width=1900&height=1069&optimize=high&format=webply",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOU46fELoVJW2F62UgfZ1_-OtwGpb9Taf6WA&s",
  "https://www.mubis.es/media/users/6547/78197/mitos-y-leyendas-del-gran-chuck-norris-comparte-los-tuyos-original.jpg",
  "https://i0.wp.com/tomatazos.buscafs.com/2015/03/feliz-cumpleanos-chuck-norris.png?quality=75&strip=all",
  "https://cloudfront-us-east-1.images.arcpublishing.com/gruponacion/DD7W52WHAZEWZKXRK2WMWO3AXA.jpg",
  "https://resizer.glanacion.com/resizer/v2/chuck-norris-y-sus-secretos-para-conservar-fuerza-B2CJ2D5MGFGAXJLY67QT23L2SI.jpg?auth=deec477d987ce8e85df58f2489c01cf5268671d7d5d59488edb976f1be46abd9&width=1280&height=854&quality=70&smart=true",
  "https://www.lavanguardia.com/files/og_thumbnail/uploads/2020/03/10/5fa90778dce37.jpeg",
  "https://www.diariodecultura.com.ar/wp-content/uploads/2025/09/asdasd-13.png",
  "https://es.digitaltrends.com/wp-content/uploads/2024/11/Chuck-Norris-1.jpg?resize=1200%2C720&p=1",
  "https://a57.foxnews.com/static.foxnews.com/foxnews.com/content/uploads/2020/03/1200/675/ChuckNorris3.jpg?ve=1&tl=1",
  "https://hips.hearstapps.com/hmg-prod/images/chuck-norris-a-renegade-texas-ranger-in-a-scene-from-the-news-photo-1754389118.pjpeg?crop=1xw:0.82545xh;0.142xw,0.0144xh",
  "https://media.losandes.com.ar/adjuntos/368/migration/resizer/v2/D7BKVKCEOBCUXFE75KP37H5AI4.jpg?auth=58046e70f1e64f80ab787fee4636cb67043a240786940b184da3c80d8e96539a&width=1980&height=1320",
  "https://es.web.img2.acsta.net/pictures/20/03/19/10/25/0297689.jpg",
  "https://media.cnn.com/api/v1/images/stellar/prod/120104060743-chuck-norris-gop-support.jpg?q=x_0,y_68,h_1141,w_2028,c_crop/h_833,w_1480",
  "https://uvn-brightspot.s3.amazonaws.com/assets/vixes/c/chuck-norris-francotirador.jpg",
  "https://www.tribute.ca/news/wp-content/uploads/2015/04/chucknorris.jpg",
];

const API = "https://api.chucknorris.io/jokes/random";

export default function TabOneScreen() {
  const [joke, setJoke] = useState("");
  const [img, setImg] = useState("");
  const [translatedJoke, setTranslatedJoke] = useState("");
  const [loading, setLoading] = useState(false);
  const didRun = useRef(false);

  const getTranslatedJoke = async (text: string) => {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        text
      )}&langpair=en|es`
    );
    const data = await res.json();
    setTranslatedJoke(data.responseData.translatedText);
  };

  const getRandomImage = async () => {
    const randomIndex = Math.floor(Math.random() * chuckImages.length);
    setImg(chuckImages[randomIndex]);
  };

  const getChuckNorrisJoke = async () => {
    const response = await fetch(API);
    const data = await response.json();
    setJoke(data.value);
  };

  const handleNewJoke = async () => {
    setLoading(true);

    await getChuckNorrisJoke();
    await getRandomImage();

    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    if (!didRun.current) {
      handleNewJoke();
      didRun.current = true;
    }
  }, []);

  return (
    <View style={styles.container}>
      {loading ? (
        <Image
          style={styles.loadingImage}
          source={{
            uri: "https://media.tenor.com/XasjKGMk_wAAAAAM/load-loading.gif",
          }}
          contentFit="contain"
          transition={0}
        />
      ) : (
        <Image
          style={styles.image}
          source={{ uri: img }}
          contentFit="cover"
          transition={1000}
        />
      )}
      <Text style={styles.originalJoke}>{joke}</Text>
      <Text
        style={[styles.translatedText, translatedJoke ? styles.visible : null]}
      >
        {translatedJoke}
      </Text>
      <View style={styles.container2}>
        <Pressable style={styles.button} onPress={handleNewJoke}>
          <Text style={styles.buttonText}>Generate new joke</Text>
        </Pressable>
        <Pressable
          style={styles.button}
          onPress={() => getTranslatedJoke(joke)}
        >
          <Text style={styles.buttonText}>Translate Joke</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#0C120C",
  },
  container2: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    gap: 4,
    backgroundColor: "#0C120C",
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginVertical: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  loadingImage: {
    width: 120,
    height: 120,
    marginVertical: 20,
  },
  button: {
    backgroundColor: "#C7D6D5",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  buttonText: {
    color: "#0C120C",
    fontSize: 16,
    fontWeight: "bold",
  },
  originalJoke: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
    color: "#ECEBF3",
  },
  translatedContainer: {
    minHeight: 60,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  translatedText: {
    fontSize: 18,
    textAlign: "center",
    opacity: 0,
    transitionDuration: "300ms",
    color: "#C7D6D5",
  },
  visible: {
    opacity: 1,
  },
});
