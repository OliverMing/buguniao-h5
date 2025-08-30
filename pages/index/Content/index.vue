<template>
	<view>
		
		<!-- <view class="top-cover">
			<image class="top" src="/static/top.jpg" mode="widthFix"></image>
		</view> -->
		
		<view class="main">
			
			<view class="top-title">
				<view class="title">
					{{ content.content_title }}
				</view>
				<view class="time">
					{{ content.content_time }}
					<text>{{ content.content_doctor }}</text>
				</view>
				
				<!-- <view class="bg flex items-center">
					<view class="left flex">
						<view></view>
						<view></view>
						<view></view>
					</view>
				</view> -->
			</view>
		
			<view class="">
				<view class="content-main" v-for="(item,index) in info">
					<view v-if="item.type == 'image'">
						<image :src="item.content" mode="widthFix" style="width: 100%;" @click="prevImage(item.content)"></image>
					</view>
					<view v-else-if="item.type == 'text'">
						<view v-html="item.content"></view>
					</view>
					<view v-else-if="item.type == 'video'">
						<video :src="item.content" style="width: 100%;height: 400upx;object-fit: contain;"></video>
					</view>
				</view>
			</view>
			
			<view class="tips">
				<!-- <view class="">
					上市公司证券投顾报告较强的技术和业务壁垒。
				</view>
				<view class="">
					业务组件团队熟悉银行核心业务运作逻辑，可将创新前沿技术融入业务框架设计，构建
					贴合场景、务实落地、高效稳健的方案；业务建模团队凭借专业积累，可将 AI 模型与算法
					深度融入银行业务场景，通过流程建模实现业务流程的梳理诊断与智能优化；数据要素团队
					挖掘银行数据价值，梳理资产、明确权属、建立标准并保障数据质量；数据建模团队运用机
					器学习等算法搭建模型，通过分析海量历史数据训练垂类模型，为银行 AI 技术赋能提供数
					据支持。
				</view>
				<view class="">
					中科金财公司是国内领先的数字经济科技赋能平台，致力于推动产业数字化转型。中科
					金财成立于 2003 年，并于 2012 年在深圳证券交易所上市。公司主要营收源自金融科技综
					合服务，通过科技赋能帮助客户实现新一轮数字化、智能化升级。
				</view>
				
				<view class="">
					自成立以来，公司深入推进人工智能、区块链、隐私计算等技术创新，打造领先的数字
					经济赋能平台，引导产业客户实现从 IT 到 DT 到 AT 的技术升级，朝着“产业互联网科技
					赋能平台”的企业定位付诸实践。
				</view>
				
				<view class="">
					建议理由：公司以金融科技解决方案、数据中心解决方案为基础,专注于 AGI、WEB3.0、
					数字人民币、数据要素核心技术研发持。趋势上，处于震荡整理中枢平台，量能温和，逢低
					关注。
				</view>
				
				<view class="">
					风险提示：经营业绩持续亏损及现金流风险、市场竞争加剧风险
				</view>
				
				<view class="sm">研究承诺</view>
				<view class="">
					本报告所采用的数据均来自合法合规渠道，通过合理判断得出结论，独立、客观地出具
					本报告。承诺遵守国家法律、法规及证券监管机构、行业自律组织的各项规章制度，恪
					守独立诚信、谨慎客观、勤勉尽职、公正公平的原则，为投资者提供专业服务。
				</view> -->
				<!-- <view class="sm">投资评级说明</view>
				
				<view class="">
					<view class="">上市公司证券投顾报告评级标准</view>
					<view class="">推荐：相对强于市场基准指数收益率 5％～15％之间；</view>
					<view class="">中性：相对于市场基准指数收益率介于-5％～+5％之间；</view>
					<view class="">回避：相对弱于市场基准指数收益率 5％以上。</view>
				</view> -->
				
				
				<!-- <view class="sm">重要声明</view>
				<view class="pre-wrap">
					国融证券股份有限公司（以下简称“ 本公司” ）具有中国证券监督管理委员会核准的证券投资咨询业务资格。本公司在自身所知情范围内，与本报告中所评价或推荐的证券
					不存在法律法规要求披露或采取限制、静默措施的利益冲突。本报告仅供本公司客户使
					用，本公司不会因接收人收到本报告而视其为客户。本公司或关联机构可能会持有报告
					中提到的公司所发行的证券并进行交易，还可能为这些公司提供或争取提供投资银行或
					财务顾问服务。本报告中的信息均来源于公开资料，本公司对这些信息的准确性、完整
					性或可靠性不作任何保证。本报告所载的资料、意见及推测仅反映本公司于发布本报告
					当日的判断，本报告所指的证券或投资标的的价格、价值及投资收入可升可跌，过往表
					现不应作为日后的表现依据。在不同时期，本公司可发出与本报告所载资料、意见及推
					测不一致的报告，本公司不保证本报告所含信息保持在最新状态。同时，本公司对本报
					告所含信息可在不发出通知的情形下做出修改，投资者应当自行关注相应的更新或修改。
					本报告仅供参考之用，不构成出售或购买证券或其他投资标的要约或邀请。在任何情况
					下，本报告中的信息和意见均不构成对任何个人的投资建议。投资者应结合自己的投资
					目标和财务状况自行判断是否采用本报告所载内容和信息并自行承担风险，本公司及雇
					员对投资者使用本报告及其内容而造成的一切后果不承担任何法律责任。 本报告版权为
					国融证券顾问有限公司所有，未经书面许可，任何机构和个人不得以任何形式翻版、复
					制和发布。如引用须注明出处为“国融证券”，且不得对本报告进行有悖原意的引用、
					删节和修改。未经授权刊载或者转发本报告的，本公司将保留向其追究法律责任的权利。
				</view>
				
				<view class="sm">
					联系地址
				</view>
				
				<view>总部：内蒙古自治区呼和浩特市武川县腾飞大道 1 号四楼</view>
				<view>驻京办：北京市西城区闹市口大街 1 号长安兴融中心西楼 11 层</view>
				<view>北京：北京市西城区宣武门西大街 129 厦 11、16 层</view>
				<view>投教基地：内蒙古自治区呼和浩特市新城区锡林南路 18 号国融证券 3 楼</view>
				<view>投教分基地：内蒙古自治区呼和浩特市武川县腾飞大道 1 号四楼</view>
				<view>四川分公司：中国（四川）自由贸易试验区成都高新区天府大道北段 869 号(三狼沐光
				森林)1 栋 2 单元 20 层 5 号</view> -->
			</view>
			
			<view class="time bottom" @click="count">
				阅读 {{ content.content_readcount }}
				<image src="/static/like.png" mode="widthFix"></image> 
				<text>{{ content.content_likecount }}</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	props:{
		content:Object
	},
	data(){
		return {
			info:null,
		}
	},
	created() {
		this.info = JSON.parse(this.content.content);
		document.title = this.content.content_doctor;
		setTimeout(() => {
			this.choose();
		},500)
	},
	methods:{
		choose:function(){
			const { shareCover,shareDesic,shareTitle,id } = this.content;
			const share = {
				title:shareTitle,
				desc:shareDesic,
				link:`${window.origin}/m?d=${id}`,
				imgUrl:shareCover
			}
			console.info(share);
			uni.$wx.updateAppMessageShareData(share);
			uni.$wx.updateTimelineShareData(share);
		},
		
		prevImage(e){
			uni.previewImage({
				urls:[e]
			})
		}
	}
}
</script>


<style>
>>>img{width: 100%;}
>>>br{
	display: none !important;
}
/* >>>span{
	font-size: 28rpx !important;
} */
>>>p{
	margin-bottom: 24rpx !important;
	/* line-height: 48rpx; */
}
page{
	background-color: #f2f2f6;
}
</style>

<style lang="scss" scoped>

.top-cover{
	margin-bottom: 12rpx;
	
	.top{
		width: 100%;
	}
}

.pre-wrap {
  white-space: pre-wrap; /* 保留换行符和空格，自动换行 */
  word-break: break-word; /* 长单词/长URL等自动换行 */
}
	
.main{
	padding: 32rpx 32rpx; background-color: #fff;
	position: relative;
	
	// &::after{
	// 	content: "上市公司";
	// 	position: absolute;
	// 	top: 0;
	// 	right: 24rpx;
	// 	padding: 6rpx 24rpx;
	// 	width: max-content;
	// 	background-color: #006fc0;
	// 	z-index: 9;
	// 	font-size: 24rpx;
	// 	color: #fff;
	// }
}

.top-title{
	padding: 16rpx 0;
	border-bottom: 4rpx solid #5a82cb;
	margin-bottom: 32rpx;
	
	.bg{
		margin-top: 32rpx;
		text{
			color: #000;
			font-size: 28rpx;
			line-height: 32rpx;
			padding-left: 12rpx;
			margin-top: -4rpx;
		}
		
		.left{
			&>view{
				width: 32rpx;
				height: 32rpx;
			}
			
			&>view:first-child{ background-color: #006fc0; }
			&>view:nth-child(2){ background-color: #6ca6d9; }
			&>view:nth-child(3){ background-color: #bcd6ed; }
		}
	}
	
	.title{
		font-weight: bold;font-size: 32rpx;
	}
	.time{font-size: 28rpx;margin: 10rpx 0;color: #888;}
	.time text{margin-left: 20rpx;}
}

.bottom{padding:20rpx 0 50rpx 0;font-size: 26rpx !important;color: #333;
display: flex;justify-content: flex-start;align-items: center;}
.bottom image{width: 28rpx;margin: 0 -10rpx 0 20rpx;}

.content-main>view{margin-bottom: 40upx;}

.tips{
	font-size: 24rpx;
	color: #888;
	line-height: 42rpx;
	
	.sm{
		color: #177cc6;
		font-weight: bold;
		margin: 12rpx 0;
	}
}















</style>