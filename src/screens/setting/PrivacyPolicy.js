import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import email from 'react-native-email';
import colors from '../../styles/colors';

export default function PrivacyPolicy() {
  return (
    <>
      <ScrollView style={styles.container}>
        <Text style={styles.modalText}>
          当社の提供する「出店場」（以下、「当アプリ」と言います。）では、お客様からお預かりする個人情報の重要性を強く認識し、個人情報の保護に関する法律、その他の関係法令を遵守すると共に、以下に定めるプライバシーポリシーに従って、個人情報を安全かつ適切に取り扱うことを宣言いたします。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第１条（個人情報の定義）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}本プライバシーポリシーにおいて、個人情報とは生存する個人に関する情報であって、氏名、生年月日、住所、電話番号、メールアドレス等、特定の個人を識別することができるものをいいます。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第２条（個人情報の管理）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}お客様からお預かりした個人情報は、不正アクセス、紛失、漏えい等が起こらないよう、慎重かつ適切に管理します。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第３条（個人情報の利用目的）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}当アプリでは、お客様からのお問い合わせやサービスへのお申し込み等を通じて、お客様の氏名、生年月日、住所、電話番号、メールアドレス等の個人情報及び、端末に関する情報（デバイスの種類、モデル、メーカー・ＯＳ・キャリ ア情報・ＩＰアドレス・ＩＤＦＡ，ＡＡＩＤ，ＧＡＩＤ等）・位置情報（ＧＰＳに基づいた緯度経度、アクセスポイントの緯度経度等）・広告に関する情報（表示場所・クリックの有無・閲覧回数等）をご提供いただく場合があります。その場合は、以下に示す利用目的のために、適正に利用するものと致 します。
          {'\n'}お客様からのお問い合わせ等に対応するため。
          {'\n'}お客様からお申し込みいただいたサービス等の提供のため。
          {'\n'}メールマガジン等の配信、セミナーやイベントのご案内等のため。
          {'\n'}当アプリが実施するアンケートへのご協力のお願いのため
          {'\n'}ユーザーに最適化された広告の提供、位置情報に基づく広告の提供
          {'\n'}パフォーマンス分析、アプリケーションの改善
          {'\n'}当サイトのサービス向上・改善、新サービスを検討するための分析等を行うため。
          {'\n'}個人を識別できない形で統計データを作成し、当アプリおよびお客様の参考資料とするため。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第４条（個人情報の第三者提供）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}お客様からお預かりした個人情報を、個人情報保護法その他の法令に基づき開示が認められる場合を除き、ご本人様の同意を得ずに第三者に提供することはありません。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第５条（個人情報の開示・訂正・削除について）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}お客様からお預かりした個人情報の開示・訂正・削除をご希望の場合は、ご本人様よりお申し出ください。適切な本人確認を行った後、速やかに対応させていただきます。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第６条（Cookie（クッキー）について）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}Cookie（クッキー）とは、お客様のサイト閲覧履歴を、お客様のコンピュータ にデータとして保存しておく仕組みです。
          {'\n'}当サイトでは、一部のコンテンツについて情報の収集にCookieを使用していま す。
          {'\n'}Cookieは、ユーザーがサイトを訪れた際に、そのユーザーのコンピュータ内に記録されます。
          {'\n'}ただし、記録される情報には、ユーザー名やメールアドレスなど、個人を特定するものは一切含まれません。
          {'\n'}また、当サイトではユーザーの方々がどのようなサービスに興味をお持ちなのかを分析したり、ウェブ上での効果的な広告の配信のためにこれらを利用させていただく場合があります。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第７条（当サイトが使用しているアクセス解析ツールについて）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}当サイトでは、Googleによるアクセス解析ツール「Googleアナリティクス」を利用しています。
          {'\n'}このGoogleアナリティクスはトラフィックデータの収集のためにCookieを使用しています。このトラフィックデータは匿名で収集されており、個人を特定するものではありません。この機能はCookieを無効にすることで収集を拒否することが出来ますので、お使いのブラウザの設定をご確認ください。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第８条（当サイトの広告について）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}当サイトでは「Amazonアソシエイト」などのアフィリエイトプログラムや第三者配信広告サービス「GoogleAdsense」を利用しています。
          {'\n'}GoogleAdsenseでは広告配信プロセスにおいてデータを収集するために、Cookieを使用しています。GoogleでCookieを使用することにより、インターネットにおけるご自身のサイトや他のサイトへのアクセス情報に基づいてユーザーに広告を配信することが可能になります。
          {'\n'}お客様はGoogle広告設定から、Cookieを使用したパーソナライズ広告を無効にすることができます。なお、Cookieに保存されている情報からお客様個人を特定することはできません。
          {'\n'}また、当アプリは、Amazon.co.jpを宣伝しリンクすることによってサイトが紹介料を獲得できる手段を提供することを目的に設定されたアフィリエイトプログラムである「Amazonアソシエイト・プログラム」の参加者です。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第９条（アクセス解析ツールについて）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}当サイトは、Googleが提供するアクセス解析ツール「Googleアナリティクス」を利用しています。Googleアナリティクスは、Cookieを使用することでお客様のトラフィックデータを収集しています。
          {'\n'}お客様はブラウザの設定でCookieを無効にすることで、トラフィックデータの収集を拒否することができます。なお、トラフィックデータからお客様個人を特定することはできません。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第１０条（本ポリシーの変更）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}当アプリは、法令の制定、改正等により、本ポリシーを適宜見直し、予告なく変更する場合があります。本ポリシーの変更は、変更後の本ポリシーが当サイトに掲載された時点、またはその他の方法により変更後の本ポリシーが閲覧可能となった時点で有効になります。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第１１条（著作権について）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}当アプリに掲載されている情報についての著作権は放棄しておりません。著作権法により認められている引用の範囲である場合を除き「内容、テキスト、画像等」の無断転載・使用を固く禁じます。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第１２条（免責事項）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}当アプリからリンクやバナーなどによって他のサイトに移動された場合、移動先サイトで提供される情報、サービス等について一切の責任を負いません。
          {'\n'}当アプリのコンテンツ・情報につきまして、可能な限り正確な情報を掲載するよう努めておりますが、誤情報が入り込んだり、情報が古くなっていることもございます。
          {'\n'}当アプリに掲載された内容によって生じた損害等の一切の責任を負いかねますのでご了承ください。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第１３条（プライバシーポリシーの変更について）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}当アプリは、個人情報に関して適用される日本の法令を遵守するとともに、本ポリシーの内容を適宜見直しその改善に努めます。
          {'\n'}修正された最新のプライバシーポリシーは常に本ページにて開示されます。{'\n'}
        </Text>

        <View style={styles.titleView}>
          <Text style={styles.textTitle}>第１４条（お問い合わせ）</Text>
        </View>
        <Text style={styles.modalText}>
          {'\n'}当アプリへの、お問い合わせに関しては、こちら（メールアドレスなど）からどうぞ。{'\n'}
        </Text>
        <TouchableOpacity onPress={() => email(['syuttenba@gmail.com'])}>
          <Text style={[styles.modalText, {color: colors.textInputColor}]}>
            syuttenba@gmail.com{'\n'}{'\n'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 15,
  },

  modalTextContainer: {
    marginBottom: 30,
    marginTop: 10,
  },

  modalText: {
    textAlign: "left",
    fontSize: 13,
    lineHeight: 15,
  },

  titleView: {
    borderLeftWidth: 4,
    borderLeftColor: colors.yellowColor,
    paddingVertical: 5,
    paddingLeft: 10,
  },

  textTitle: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});
