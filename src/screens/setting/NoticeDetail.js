import React from 'react';
import { Text, ScrollView, StatusBar } from 'react-native';
import styles from '../../styles/setting/noticeDetail';

export default function NoticeDetail() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <ScrollView style={styles.container}>
        <Text style={styles.textTitle}>
          機種変更の際の注意点 1
        </Text>
        <Text style={styles.textContent}>
          今回は、スマホの機種変更時に気をつけるべき注意点などをご紹介しました。
          スマホは今や私たちの生活に欠かせないアイテムの1つとなっています。さまざまな場面で活躍してくれる分、より高機能な機種を求める方も多いでしょう。
          スマホの機種変更をする際は、ただお店に行って本体を変更するだけではなく、データのバックアップやID・パスワードを控えておくなど、ある程度の事前準備が必要になります。
          今回ご紹介した機種変更時の手順やポイント、注意点などをぜひ参考にしてくださいね。
          ドクター・ホームネットでは、パソコン修理からホームネットワーク、スマートハウスまで生活に役立つさまざまな情報をご紹介しています。他のコラムもぜひご覧ください。
        </Text>
      </ScrollView>
    </>
  );
}
