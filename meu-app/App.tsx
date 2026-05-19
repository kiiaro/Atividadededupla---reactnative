import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';

interface Noticia {
  id: number;
  titulo: string;
  resumo: string;
  conteudo: string;
  imagem: string;
  autor: string;
  data: string;
}

const NOTICIAS_MOCK: Noticia[] = [
  {
    id: 1,
    titulo: "Fim do mistério! Carlo Ancelotti convoca Neymar para a Copa do Mundo 2026",
    resumo: "O craque do Santos foi a grande surpresa na lista final de 26 jogadores anunciada no Museu do Amanhã.",
    conteudo: "Após meses de suspense devido ao seu histórico físico, o camisa 10 carimbou sua vaga para o Mundial do México, Canadá e Estados Unidos. O técnico Carlo Ancelotti surpreendeu o país ao incluir o maior artilheiro da história da Amarelinha na convocação oficial realizada nesta segunda-feira. Com isso, Neymar disputará sua quarta Copa do Mundo consecutiva, igualando o feito de lendas como o Rei Pelé e Ronaldo Fenômeno. Ancelotti explicou que avaliou o atleta durante todo o ano e destacou sua evolução física recente no Santos como o fator decisivo. Em suas redes sociais, o craque celebrou o anúncio com campanhas publicitárias confirmando o tão aguardado 'comeback'.",
    imagem: "https://admin.cnnbrasil.com.br/wp-content/uploads/sites/12/2026/05/neymar-convocado-e1779146643456.webp?w=800",
    autor: "Marcos Vinícius",
    data: "Atualizado hoje"
  },
  {
    id: 2,
    titulo: "Fervura em Madrid: Mbappé desabafa contra treinador e expõe crise nos bastidores",
    resumo: "O astro francês quebrou o silêncio após vitória do Real Madrid e revelou incômodo com nova função técnica.",
    conteudo: "Kylian Mbappé balançou as estruturas do Real Madrid ao abrir o jogo em entrevista bombástica. O atacante francês expressou sua forte insatisfação nos bastidores após ser comunicado pela comissão técnica de que estaria, no atual momento, considerado como a 'quarta opção' para o ataque do elenco merengue, ficando atrás de companheiros como Vinícius Júnior. Apesar do desabafo público que agitou a imprensa espanhola, Mbappé fez questão de descartar qualquer boato sobre uma Autism ou possível saída na próxima janela de transferências, garantindo que segue feliz vivendo em Madrid e focado em dar o seu melhor para reconquistar seu espaço absoluto na equipe titular.",
    imagem: "https://s2-ge.glbimg.com/b9jCU-_bTyBNlukwL2PhxwKYEO8=/0x0:2220x1483/600x0/smart/filters:gifv():strip_icc()/i.s3.glbimg.com/v1/AUTH_bc8228b6673f488aa253bbcb03c80ec5/internal_photos/bs/2026/q/T/XyS1ZbT2O4IXeMyXL2Bw/2026-02-21t193758z-230769359-up1em2l1ij92z-rtrmadp-3-soccer-spain-osa-rma.jpg?w=800",
    autor: "Gabriel Torres",
    data: "Há 1 dia"
  },
  {
    id: 3,
    titulo: "Grupo C definido: Brasil enfrentará Marrocos na estreia em Nova Jersey",
    resumo: "A Seleção Brasileira já conhece seus adversários e locais dos encontos da fase de grupos.",
    conteudo: "A caminhada rumo ao sonhado hexacampeonato começará oficialmente no dia 13 de junho no MetLife Stadium, contra a forte seleção de Marrocos, semifinalista do último mundial. Integrando o Grupo C, a equipe comandada por Ancelotti também medirá forças contra o Haiti no dia 19 de junho na Filadélfia, fechando a primeira fase contra a Escócia no dia 24 de junho em Miami. Os jogadores começam a se apresentar na Granja Comary no fim de maio antes do embarque final para os Estados Unidos, onde realizarão dois amistosos preparatórios antes da estreia oficial.",
    imagem: "https://lncimg.lance.com.br/cdn-cgi/image/width=950,quality=75,fit=pad,format=webp/uploads/2023/03/25/641f8a68c8e48.jpeg?w=800",
    autor: "Ana Júlia",
    data: "Ontem"
  },
  {
    id: 4,
    titulo: "França divulga pré-lista para o Mundial com Mbappé e base campeã de 2018",
    resumo: "Didier Deschamps aposta na experiência de seus principais astros para buscar a terceira estrela.",
    conteudo: "O técnico Didier Deschamps anunciou a lista provisória de convocados da França para a Copa do Mundo de 2026. Sem grandes surpresas ou improvisações de última hora, o comandante francês manteve seu núcleo de total confiança, liderado por Kylian Mbappé e Ousmane Dembélé. O elenco tenta apagar as oscilações recentes nos torneios europeus e foca inteiramente na preparação física para suportar o clima norte-americano. A lista final com os 26 nomes definitivos que viajam para o torneio será entregue obrigatoriamente à FIFA até o dia 2 de junho.",
    imagem: "https://gestor.deolhonacidade.net/assets/b45ef2af-0f3b-4804-9d9f-d7d027306528?width=800&quality=70?w=800",
    autor: "Lucas Alencar",
    data: "Há 2 dias"
  },
  {
    id: 5,
    titulo: "Revolução no VAR: FIFA testa novo sistema de impedimento por IA para a Copa",
    resumo: "A tecnologia promete reduzir o tempo de checagem dos lances polêmicos para menos de 5 segundos.",
    conteudo: "A FIFA iniciou a fase final de testes de uma tecnologia inovadora baseada em inteligência artificial para detectar impedimentos de forma instantânea. O sistema utiliza mais de 30 câmeras de alta precisão espalhadas pela cobertura do estádio, mapeando os jogadores em tempo real com até 50 pontos de articulação corpórea. Assim que um passe é feito para um jogador em posição irregular, um aviso sonoro é enviado direto para o chip no ouvido do árbitro principal. A expectativa é eliminar completamente os minutos de paralisação e cansaço da torcida esperando as linhas traçadas manualmente.",
    imagem: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800",
    autor: "Thiago Silva",
    data: "Há 4 dias"
  }
];

export default function App() {
  const [telaAtual, setTelaAtual] = useState<'lista' | 'detalhes'>('lista');
  const [noticiaSelecionada, setNoticiaSelecionada] = useState<Noticia | null>(null);

  const irParaDetalhes = (noticia: Noticia) => {
    setNoticiaSelecionada(noticia);
    setTelaAtual('detalhes');
  };

  const irParaLista = () => {
    setTelaAtual('lista');
    setNoticiaSelecionada(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerGlobal}>
        <Image 
          source={require('./assets/bolanarede.png')} 
          style={styles.logoApp} 
          resizeMode="contain"
        />
      </View>

      {telaAtual === 'lista' && (
        <ScrollView style={styles.conteudo}>
          <Text style={styles.tituloSecao}>Plantão da Copa & Futebol</Text>
          
          {NOTICIAS_MOCK.map((noticia) => (
            <TouchableOpacity 
              key={noticia.id} 
              style={styles.cartaoNoticia}
              onPress={() => irParaDetalhes(noticia)}
              activeOpacity={0.8}
            >
              <Image source={{ uri: noticia.imagem }} style={styles.imagemCartao} />
              <View style={styles.infoCartao}>
                <Text style={styles.dataNoticia}>{noticia.data}</Text>
                <Text style={styles.tituloNoticia}>{noticia.titulo}</Text>
                <Text style={styles.resumoNoticia} numberOfLines={2}>
                  {noticia.resumo}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {telaAtual === 'detalhes' && noticiaSelecionada && (
        <ScrollView style={styles.conteudo}>
          <TouchableOpacity style={styles.botaoVoltar} onPress={irParaLista}>
            <Text style={styles.textoBotaoVoltar}>← Voltar para o feed</Text>
          </TouchableOpacity>

          <Image source={{ uri: noticiaSelecionada.imagem }} style={styles.imagemDetalhe} />
          
          <View style={styles.corpoDetalhe}>
            <Text style={styles.dataNoticia}>{noticiaSelecionada.data} • Por {noticiaSelecionada.autor}</Text>
            <Text style={styles.tituloDetalhe}>{noticiaSelecionada.titulo}</Text>
            <Text style={styles.textoNoticia}>{noticiaSelecionada.conteudo}</Text>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerGlobal: {
    backgroundColor: '#1b4332',
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#122c21',
  },
  logoApp: {
    width: 260,
    height: 65,
  },
  conteudo: {
    flex: 1,
    padding: 16,
  },
  tituloSecao: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  cartaoNoticia: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imagemCartao: {
    width: '100%',
    height: 240,
  },
  infoCartao: {
    padding: 12,
  },
  dataNoticia: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  tituloNoticia: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 6,
  },
  resumoNoticia: {
    fontSize: 14,
    color: '#444',
  },
  botaoVoltar: {
    paddingVertical: 8,
    marginBottom: 12,
  },
  textoBotaoVoltar: {
    color: '#1b4332',
    fontWeight: 'bold',
    fontSize: 16,
  },
  imagemDetalhe: {
    width: '100%',
    height: 300,
    borderRadius: 8,
  },
  corpoDetalhe: {
    paddingVertical: 16,
  },
  tituloDetalhe: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111',
    marginVertical: 10,
  },
  textoNoticia: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginTop: 10,
  },
});