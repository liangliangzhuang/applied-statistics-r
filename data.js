const course = [
 {
  "id": "ch01",
  "title": "绪论",
  "sections": [
   "统计学及其应用",
   "统计分析的基本过程",
   "统计学的产生与发展",
   "统计计算与 R 语言",
   "本书的内容安排与学习方法"
  ],
  "sec": 2,
  "name": "改变顾客构成",
  "task": "保持两类顾客的组内评分不变，把新顾客占比从 60% 改为 30%。总体评分怎样变化？这能否说明服务改善？",
  "starter": "survey <- data.frame(quarter = c(\"Q1\",\"Q2\"), new = c(60,40), returning = c(40,60))\nprint(survey)\ngroup_mean <- c(new = 4.0, returning = 4.5)\nnew_share <- 0.30\n# TODO 用 new_share 计算新的加权平均分，写出解释。",
  "packages": [],
  "question": "两类顾客的平均评分都没变，总评分为什么上升？",
  "data": "脚本内的两季度顾客人数与组均值",
  "setup": "# 运行准备 ----\n# 本章无须加载外部程序包。",
  "snippets": [
   [
    11,
    22,
    "# 1.1  统计学及其应用 ----\n# 联系顾客满意度调查，区分描述、推断与实际决策。\n\n# 1.1.1  统计学的概念 ----\n# 先确定总体、样本与观测单位。\n\n# 1.1.2  统计学的基本方法 ----\n# 区分对已调查顾客的描述与对总体的推断。\n\n# 1.1.3  统计学的应用 ----\n# 对照教材中的四类研究问题。"
   ],
   [
    23,
    44,
    "# 1.2  统计分析的基本过程 ----\n# 比较人数占比与总体评分，先读 survey 的两行。\n\n# 1.2.1  明确研究问题 ----\n# 组内满意度不变时，总平均得分是否也不变？\n\n# 1.2.2  数据的收集与整理 ----\n# 录入教材表中两类顾客人数。\nsurvey <- data.frame(quarter = c(\"Q1\",\"Q2\"), new = c(60,40), returning = c(40,60))\n\n# 1.2.3  统计分析方法的选择与应用 ----\n# 用两类顾客所占比重加权。\nsurvey$score <- with(survey, (4.0*new + 4.5*returning)/(new + returning))\nprint(survey)\nbarplot(t(as.matrix(survey[c(\"new\",\"returning\")])), names.arg=survey$quarter,\n        col=c(\"#225979\",\"#86BBB5\"), legend.text=c(\"New\",\"Returning\"), ylab=\"Customers\")\n\n# 1.2.4  分析结果的解释与评价 ----\n# 练习　保持组内评分不变，改动新顾客的占比再比较。\nshare <- seq(0,1,.1)\nplot(share,4*share+4.5*(1-share),type=\"b\",ylab=\"Mean score\",xlab=\"New customer share\")"
   ],
   [
    45,
    57,
    "# 1.3  统计学的产生与发展 ----\n# 1.3.1  统计学的产生 ----\n# 结合调查与人口资料阅读。\n\n# 1.3.2  现代统计学的发展 ----\n# 参看代表性工作表。\n\n# 1.3.3  我国概率统计研究与教育的发展 ----\n# 参看我国学者的工作表。\n\n# 1.3.4  大数据与人工智能时代的统计学 ----\n# 思考增加数据量能否消除覆盖偏差。"
   ],
   [
    58,
    64,
    "# 1.4  统计计算与 R 语言 ----\n# 1.4.1  统计计算的作用 ----\n# 用 1.2 的算式核对加权均值。\n\n# 1.4.2  R 语言的特点及应用 ----\n# 需要熟悉操作时打开附录 A 的 first-r.Rproj。"
   ],
   [
    65,
    66,
    "# 1.5  本书的内容安排与学习方法 ----\n# 按教材规划学习顺序。"
   ]
  ]
 },
 {
  "id": "ch02",
  "title": "概率与统计基础",
  "sections": [
   "总体、样本与数据",
   "随机变量及其概率分布",
   "随机变量的数字特征",
   "抽样分布与统计推断"
  ],
  "sec": 4,
  "name": "样本量与抽样波动",
  "task": "从同一教学总体分别抽取 25 人和 100 人，重复 1000 次。比较两组样本均值的标准差。",
  "starter": "set.seed(123)\npopulation_height <- rnorm(10000, 170, 8)\nset.seed(31)\ndraw <- function(n) replicate(1000, mean(sample(population_height,n)))\nprint(sd(draw(25)))\n# TODO 更换样本量，比较两次结果之比。",
  "packages": [],
  "question": "样本量从 25 增至 100，样本均值还会波动多大？",
  "data": "固定种子生成的身高、data/student-scores.csv 中的成绩",
  "setup": "# 运行准备 ----\n# 本章无须加载外部程序包。",
  "snippets": [
   [
    11,
    49,
    "# 2.1  总体、样本与数据 ----\n# 构造身高总体，区分总体与样本的分母。\n\n# 2.1.1  总体与样本 ----\nset.seed(123)\npopulation_height <- rnorm(10000, mean = 170, sd = 8)\npopulation_size <- length(population_height)\npopulation_mean <- mean(population_height)\n\n# 2.1.2  参数与统计量 ----\n# 总体方差以 N 为分母。样本方差 var() 以 n - 1 为分母。\npopulation_sd <- sqrt(mean((population_height - population_mean)^2))\nsample_height <- sample(population_height, 100, replace = FALSE)\ncomparison <- data.frame(\n  指标 = c(\"均值（厘米）\", \"标准差（厘米）\", \"个体数\"),\n  教学总体 = c(population_mean, population_sd, population_size),\n  一次样本 = c(mean(sample_height), sd(sample_height), length(sample_height))\n)\ncat(\"\\n2.1  教学总体与一次不放回简单随机样本\\n\")\ncomparison_display <- comparison\ncomparison_display$教学总体 <- c(sprintf(\"%.2f\", comparison$教学总体[1:2]), population_size)\ncomparison_display$一次样本 <- c(sprintf(\"%.2f\", comparison$一次样本[1:2]), length(sample_height))\nprint(comparison_display, row.names = FALSE)\n\n# 2.1.3  数据类型与计量尺度 ----\n# 数据类型与计量尺度\ndata_type_table <- data.frame(\n  类型 = c(\"无序分类\", \"有序分类\", \"数值\"),\n  例子 = c(\"专业、组别\", \"满意度等级\", \"人数、身高\"),\n  可进行的比较 = c(\"是否同类、各类比例\", \"等级先后、各等级比例\", \"数量差异，需结合单位和尺度\")\n)\n\n# 将厘米换成米，比较两种单位下的样本变异系数。\nsample_m <- sample_height / 100\ncv_cm <- sd(sample_height) / mean(sample_height)\ncv_m <- sd(sample_m) / mean(sample_m)\nprint(c(厘米制变异系数 = cv_cm, 米制变异系数 = cv_m))\nstopifnot(isTRUE(all.equal(cv_cm, cv_m)))"
   ],
   [
    50,
    176,
    "# 2.2  随机变量及其概率分布 ----\n# 按分布参数比较概率、密度与分位数。\n\n# 2.2.1  随机变量与分布函数 ----\n# 从全校等概率抽一人。A 为抽中新生，B 为抽中住在东区的学生。\n# 这是另一组教学设定，未给前面的模拟身高数据指定年级和宿舍。\nn_all <- 10000\nn_new <- 3000\nn_east <- 4000\nn_both <- 1200\np_A <- n_new / n_all\np_B <- n_east / n_all\np_AB <- n_both / n_all\np_A_given_B <- n_both / n_east\np_B_given_A <- n_both / n_new\ncat(\"\\n2.2.1  两个事件及其条件概率\\n\")\nprint(c(\"P(A)\" = p_A, \"P(B)\" = p_B, \"P(A 且 B)\" = p_AB,\n        \"P(A | B)\" = p_A_given_B, \"P(B | A)\" = p_B_given_A))\n# 在这组人数设定下，P(A 且 B) = P(A)P(B)，所以两个事件独立。\nstopifnot(isTRUE(all.equal(p_AB, p_A * p_B)))\n\n# 2.2.2  离散型随机变量及其常用分布 ----\n# 伯努利、二项和泊松分布\n# 不合格记为 1，合格记为 0。一次伯努利试验可用 size = 1 的二项分布计算。\np_defect <- 0.08\nbernoulli_example <- data.frame(\n  检验结果 = c(\"0（合格）\", \"1（不合格）\"),\n  概率 = dbinom(0:1, size = 1, prob = p_defect),\n  累积概率 = pbinom(0:1, size = 1, prob = p_defect)\n)\ncat(\"\\n2.2.2  单件产品、10 次抛硬币、10 分钟内到店人数\\n\")\nprint(bernoulli_example, row.names = FALSE)\n\nbinomial_n <- 10\nbinomial_p <- 0.5\nbinomial_x <- 0:binomial_n\nbinomial_example <- data.frame(\n  正面次数 = binomial_x,\n  概率 = dbinom(binomial_x, size = binomial_n, prob = binomial_p)\n)\nprint(binomial_example, row.names = FALSE)\n\n# 10 分钟内平均到店 3 人。图中只画到 10 人，超过 10 人的概率需要另计。\npoisson_x <- 0:10\npoisson_example <- data.frame(\n  到店顾客数 = poisson_x,\n  概率 = dpois(poisson_x, lambda = 3)\n)\npoisson_tail <- ppois(10, lambda = 3, lower.tail = FALSE)\nprint(poisson_example, row.names = FALSE)\ncat(sprintf(\"超过 10 人的概率为 %.3f%%。\\n\", 100 * poisson_tail))\nstopifnot(isTRUE(all.equal(sum(poisson_example$概率) + poisson_tail, 1)))\n\n# 2.2.3  连续型随机变量及其常用分布 ----\n# 均匀、指数和正态分布\n# 规则发车、乘客到站时刻在一个周期内均匀分布，时间以分钟为单位。\nwait_interval <- punif(4, min = 0, max = 10) - punif(2, min = 0, max = 10)\n# 齐次泊松过程中每小时平均来电 2 次，等待时间以小时为单位。\ncall_tail <- pexp(1, rate = 2, lower.tail = FALSE)\ncat(\"\\n2.2.3  两种等待时间模型\\n\")\nprint(c(候车2至4分钟的概率 = wait_interval, 等待来电超过1小时的概率 = call_tail))\nstopifnot(isTRUE(all.equal(call_tail, exp(-2))))\n\n# 对比正态模型下的概率与固定的 10 000 个身高值中实际落入该区间的比例。\nheight_prob <- pnorm(178, 170, 8) - pnorm(162, 170, 8)\nheight_fraction <- mean(population_height >= 162 & population_height <= 178)\ncat(\"身高在 162 至 178 厘米之间\\n\")\nprint(c(正态模型概率 = height_prob, 模拟总体比例 = height_fraction))\nk_sd <- 1:3\nnormal_probs <- pnorm(k_sd) - pnorm(-k_sd)\nprint(data.frame(与均值最多相差的标准差个数 = k_sd, 区间概率 = normal_probs),\n      row.names = FALSE)\n\n# 2.2.4  分位数与常用概率计算函数 ----\n# d 求概率或密度，p 求累积概率，q 求分位数，r 生成随机数。\ndistribution_functions <- data.frame(\n  分布 = c(\n    \"伯努利分布\",\n    \"二项分布\",\n    \"泊松分布\",\n    \"均匀分布\",\n    \"指数分布\",\n    \"正态分布\"\n  ),\n  概率或密度 = c(\n    \"dbinom()\",\n    \"dbinom()\",\n    \"dpois()\",\n    \"dunif()\",\n    \"dexp()\",\n    \"dnorm()\"\n  ),\n  累积概率 = c(\n    \"pbinom()\",\n    \"pbinom()\",\n    \"ppois()\",\n    \"punif()\",\n    \"pexp()\",\n    \"pnorm()\"\n  ),\n  分位数 = c(\n    \"qbinom()\",\n    \"qbinom()\",\n    \"qpois()\",\n    \"qunif()\",\n    \"qexp()\",\n    \"qnorm()\"\n  ),\n  随机数 = c(\n    \"rbinom()\",\n    \"rbinom()\",\n    \"rpois()\",\n    \"runif()\",\n    \"rexp()\",\n    \"rnorm()\"\n  )\n)\n\ncoin_five <- dbinom(5, size = 10, prob = 0.5)\nheight_below <- pnorm(175, mean = 170, sd = 8)\nstandard_quantile <- qnorm(0.975, mean = 0, sd = 1)\ndefect_quantile <- qbinom(0.9, size = 1, prob = p_defect)\ncat(\"\\n2.2.4  概率与分位数\\n\")\nprint(c(十次中恰有五次正面 = coin_five, 候车2至4分钟 = wait_interval,\n        身高不超过175厘米 = height_below, 标准正态分布下侧0.975分位数 = standard_quantile,\n        伯努利分布下侧0.9分位数 = defect_quantile))"
   ],
   [
    177,
    223,
    "# 2.3  随机变量的数字特征 ----\n# 比较离差平方和的两种分母，再检查非线性关系。\n\n# 2.3.1  数学期望与方差 ----\n# 代入第 2.2 节各模型的参数，计算理论期望、方差和标准差。\ndist_moments <- data.frame(\n  分布 = c(\"伯努利\", \"二项\", \"泊松\", \"均匀\", \"指数\", \"正态\"),\n  期望 = c(p_defect, binomial_n * binomial_p, 3, (0 + 10) / 2, 1 / 2, 170),\n  方差 = c(p_defect * (1 - p_defect), binomial_n * binomial_p * (1 - binomial_p),\n           3, (10 - 0)^2 / 12, 1 / 2^2, 8^2)\n)\ndist_moments$标准差 <- sqrt(dist_moments$方差)\ncat(\"\\n2.3.1  六个模型的数字特征（各行单位同相应案例）\\n\")\nprint(dist_moments, row.names = FALSE, digits = 7)\n\n# 6 个成绩的二阶中心矩和样本方差共用同一个离差平方和。\nscores <- c(78, 85, 91, 74, 88, 93)\nscore_n <- length(scores)\nscore_dev <- scores - mean(scores)\nm2 <- mean(score_dev^2)\nm3 <- mean(score_dev^3)\nm4 <- mean(score_dev^4)\nscore_var <- var(scores)\ncat(\"6 个成绩的样本数字特征\\n\")\nprint(c(均值 = mean(scores), 二阶中心矩 = m2, 样本方差 = score_var,\n        矩偏度 = m3 / m2^(3 / 2), 超额峰度 = m4 / m2^2 - 3))\nstopifnot(isTRUE(all.equal(m2, (score_n - 1) / score_n * score_var)))\n\n# 2.3.2  协方差与相关系数 ----\n# X 等概率地取 -1、0、1，且 Y = X^2。\n# 这里列出了完整分布，按相应的概率计算期望、方差与协方差。\nx_possible <- c(-1, 0, 1)\ny_possible <- x_possible^2\nprob <- rep(1 / 3, 3)\nex <- sum(x_possible * prob)\ney <- sum(y_possible * prob)\nvar_x <- sum((x_possible - ex)^2 * prob)\nvar_y <- sum((y_possible - ey)^2 * prob)\ncov_xy <- sum((x_possible - ex) * (y_possible - ey) * prob)\nrho_xy <- cov_xy / sqrt(var_x * var_y)\ncat(\"\\n2.3.2  不相关且不独立的例子\\n\")\nprint(c(\"E(X)\" = ex, \"E(Y)\" = ey, \"Var(X)\" = var_x, \"Var(Y)\" = var_y,\n        \"Cov(X,Y)\" = cov_xy, \"相关系数\" = rho_xy,\n        \"P(Y=0)\" = sum(prob[y_possible == 0]),\n        \"P(Y=0 | X=0)\" = sum(prob[y_possible == 0 & x_possible == 0]) /\n                          sum(prob[x_possible == 0])))"
   ],
   [
    224,
    409,
    "# 2.4  抽样分布与统计推断 ----\n# 沿用 2.1 的总体与样本，比较各样本量的标准误。最后可调用 plot_ch02(1) 至 plot_ch02(9)。\n\n# 2.4.1  样本均值的抽样分布 ----\n# 从 3 人中不放回地简单随机抽取 2 人，不计顺序。\nsmall_height <- c(甲 = 160, 乙 = 170, 丙 = 180)\npairs_index <- combn(seq_along(small_height), 2)\npair_means <- apply(pairs_index, 2, function(i) mean(small_height[i]))\nenumeration <- data.frame(\n  抽中的学生 = apply(pairs_index, 2, function(i) paste(names(small_height)[i], collapse = \"、\")),\n  身高 = apply(pairs_index, 2, function(i) paste(small_height[i], collapse = \"、\")),\n  样本均值 = pair_means,\n  概率 = rep(1 / ncol(pairs_index), ncol(pairs_index))\n)\ncat(\"\\n2.4.1  3 人抽取 2 人的全部结果（厘米）\\n\")\nprint(enumeration, row.names = FALSE)\nmean_of_means <- sum(pair_means * enumeration$概率)\nvar_of_means <- sum((pair_means - mean_of_means)^2 * enumeration$概率)\nsmall_var <- mean((small_height - mean(small_height))^2)\nprint(c(总体方差 = small_var, 样本均值的期望 = mean_of_means,\n        样本均值的方差 = var_of_means, 样本均值的标准误 = sqrt(var_of_means)))\n\n# 2.4.2  样本均值的标准误 ----\n# 已知总体标准差时的理论标准误。sigma_N 的平方以 N 为分母。\nse_without_replacement <- function(n, N, sigma_N) {\n  sigma_N / sqrt(n) * sqrt((N - n) / (N - 1))\n}\nse_small <- se_without_replacement(2, 3, sqrt(small_var))\nstopifnot(isTRUE(all.equal(se_small^2, var_of_means)))\ncat(\"\\n2.4.2  按两种抽样方式计算的理论标准误（厘米）\\n\")\nsizes <- c(25, 100, 400)\nprint(data.frame(\n  样本量 = sizes,\n  有放回独立抽样 = population_sd / sqrt(sizes),\n  不放回简单随机抽样 = se_without_replacement(sizes, population_size, population_sd)\n), row.names = FALSE)\n\n# 2.4.3  综合案例：学生平均身高的抽样估计 ----\n# 每种样本量下独立抽样 2 000 次。每次均从同一完整总体开始。\nset.seed(20261018)\nsample_mean_once <- function(n) {\n  mean(sample(population_height, size = n, replace = FALSE))\n}\nmeans_25 <- replicate(2000, sample_mean_once(25))\nmeans_100 <- replicate(2000, sample_mean_once(100))\nmeans_400 <- replicate(2000, sample_mean_once(400))\nsampling_summary <- data.frame(\n  样本量 = sizes,\n  样本均值的平均数 = c(mean(means_25), mean(means_100), mean(means_400)),\n  样本均值的标准差 = c(sd(means_25), sd(means_100), sd(means_400)),\n  理论标准误 = se_without_replacement(sizes, population_size, population_sd)\n)\ncat(\"\\n2.4.3  2 000 次重复抽样的结果（厘米）\\n\")\nprint(round(sampling_summary, 3), row.names = FALSE)\n\n# 2.4.4  参数估计与假设检验 ----\n# 回到第 2.1 节的第一次抽样。仅由样本和已知总体人数估计标准误。\nalpha <- 0.05\nn_height <- length(sample_height)\nse_height <- sd(sample_height) / sqrt(n_height) * sqrt(1 - n_height / population_size)\nci_height <- mean(sample_height) + c(-1, 1) * qnorm(1 - alpha / 2) * se_height\nz_height <- (mean(sample_height) - 170) / se_height\np_height <- 2 * pnorm(-abs(z_height))\ncat(\"\\n2.4.4  固定总体的平均身高（厘米），近似 95% 置信区间和双侧检验\\n\")\nprint(c(样本均值 = mean(sample_height), 估计标准误 = se_height,\n        置信下限 = ci_height[1], 置信上限 = ci_height[2], z = z_height, p = p_height))\ncat(\"在 0.05 显著性水平下，\", if (p_height <= alpha) \"拒绝\" else \"不拒绝\",\n    \"总体均值等于 170 厘米的原假设。\\n\", sep = \"\")\n\n# 2.4.5  正态总体的抽样分布及其应用 ----\n# 车间零件的抗拉强度（MPa）。假定样本来自正态总体，各次观测独立，方差未知。\n# 只有样本汇总量，直接用公式计算，无须另造 25 个观测值。\nn_part <- 25\nxbar_part <- 54\ns_part <- 10\nmu0_part <- 50\ndf_part <- n_part - 1\nse_part <- s_part / sqrt(n_part)\nt_part <- (xbar_part - mu0_part) / se_part\nt_critical <- qt(1 - alpha / 2, df = df_part)\nci_part <- xbar_part + c(-1, 1) * t_critical * se_part\np_part <- 2 * pt(abs(t_part), df = df_part, lower.tail = FALSE)\n\n# 对照用的 1.96 是标准正态临界值的近似值。本例应使用自由度为 24 的 t 分布。\nci_normal <- xbar_part + c(-1, 1) * 1.96 * se_part\np_normal <- 2 * pnorm(-abs(t_part))\ncat(\"\\n2.4.5  零件抗拉强度（MPa），双侧检验与 95% 置信区间\\n\")\nprint(c(估计标准误 = se_part, t = t_part, 自由度 = df_part))\nprint(data.frame(\n  参考分布 = c(\"t 分布\", \"标准正态分布（对照）\"),\n  临界值 = c(t_critical, 1.96),\n  置信下限 = c(ci_part[1], ci_normal[1]),\n  置信上限 = c(ci_part[2], ci_normal[2]),\n  双侧p值 = c(p_part, p_normal),\n  拒绝原假设 = c(p_part, p_normal) <= alpha\n), digits = 7, row.names = FALSE)\ncat(\"按 t 分布检验，\", if (p_part <= alpha) \"拒绝\" else \"不拒绝\",\n    \"总体均值等于 50 的原假设。\\n\", sep = \"\")\n\n# 分布与抽样图的绘制 ----\n# 复绘教材中的分布图 ----------------------------------------------------\n# 1 伯努利分布，2 二项分布，3 泊松分布，4 均匀分布，5 指数分布，\n# 6 身高模型，7 不同参数的正态分布，8 标准正态分布，9 样本均值的抽样分布。\n# 函数只绘制所选的图。在 RStudio 中可用 Plots 窗格查看。\nplot_ch02 <- function(id) {\n  stopifnot(is.numeric(id), length(id) == 1L, id %in% 1:9)\n  if (!interactive() && dev.cur() == 1L) {\n    stop(\"请在 RStudio 中调用绘图函数，或先打开图形设备。\")\n  }\n  old_par <- par(mar = c(4, 4.4, 2.5, 1), las = 1, bty = \"l\", font.main = 1, cex.main = 1,\n                 cex.axis = 0.9, cex.lab = 0.96)\n  on.exit(par(old_par))\n  blue <- \"#006CB8\"\n  light <- \"#C9E8FA\"\n  orange <- \"#C65223\"\n\n  if (id <= 3) {\n    dat <- list(bernoulli_example, binomial_example, poisson_example)[[id]]\n    title <- c(\"单件产品的检验结果\", \"抛掷 10 次均匀硬币\", \"10 分钟内到店的顾客数\")[id]\n    px <- barplot(dat$概率, names.arg = dat[[1]], col = \"#099BE5\", border = blue,\n                  ylim = c(0, max(dat$概率) * 1.20), main = title,\n                  xlab = names(dat)[1], ylab = \"概率\")\n    decimals <- c(2, 3, 4)[id]\n    text(px, dat$概率, labels = formatC(dat$概率, digits = decimals, format = \"f\"),\n         pos = 3, cex = 0.8)\n  } else if (id == 4) {\n    plot(c(-1, 11), c(0, 0.12), type = \"n\", main = \"公交候车时间的均匀分布\",\n         xlab = \"候车时间（分钟）\", ylab = \"概率密度\")\n    rect(0, 0, 10, dunif(5, 0, 10), col = light, border = blue)\n    segments(c(-1, 10), 0, c(0, 11), 0, col = blue)\n  } else if (id == 5) {\n    x <- seq(0, 3, length.out = 500)\n    y <- dexp(x, rate = 2)\n    plot(x, y, type = \"n\", ylim = c(0, 2.1), main = \"等待下一次来电的时间\",\n         xlab = \"等待时间（小时）\", ylab = \"概率密度\")\n    polygon(c(0, x, 3), c(0, y, 0), col = light, border = NA)\n    lines(x, y, col = blue, lwd = 2)\n  } else if (id == 6) {\n    x <- seq(138, 202, length.out = 801)\n    y <- dnorm(x, mean = 170, sd = 8)\n    plot(x, y, type = \"n\", ylim = c(0, max(y) * 1.05), main = \"学生身高的正态模型\",\n         xlab = \"身高（厘米）\", ylab = \"概率密度\")\n    inside <- x >= 162 & x <= 178\n    polygon(c(162, x[inside], 178), c(0, y[inside], 0), col = light, border = NA)\n    lines(x, y, col = blue, lwd = 2)\n    abline(v = c(162, 170, 178), lty = c(3, 2, 3), col = blue)\n    rect(166, 0.015, 174, 0.021, col = light, border = NA)\n    text(170, 0.018, labels = sprintf(\"%.1f%%\", 100 * height_prob))\n  } else if (id == 7) {\n    x <- seq(-3.5, 4.5, length.out = 801)\n    y <- cbind(dnorm(x, 0, 1), dnorm(x, 0, 0.5), dnorm(x, 2, 0.5))\n    par(mar = c(7.8, 4.4, 0.9, 1))\n    colors <- c(blue, orange, \"#00795E\")\n    matplot(x, y, type = \"l\", col = colors, lty = 1:3, lwd = 2,\n            xlab = \"取值\", ylab = \"概率密度\", main = \"\")\n    offset <- 0.96 * par(\"mai\")[1] / par(\"pin\")[2]\n    legend(\"bottom\", inset = c(0, -offset), xpd = NA,\n           legend = c(\"均值 0，标准差 1\", \"均值 0，标准差 0.5\", \"均值 2，标准差 0.5\"),\n           col = colors, lty = 1:3, lwd = 2, bty = \"n\", cex = 0.8)\n  } else if (id == 8) {\n    x <- seq(-4, 4, length.out = 2001)\n    plot(x, dnorm(x), type = \"l\", lwd = 2, col = blue, ylim = c(0, 0.45),\n         xlab = \"取值\", ylab = \"概率密度\", main = \"标准正态分布的区间概率\")\n    heights <- c(0.05, 0.12, 0.19)\n    segments(-k_sd, 0, -k_sd, heights, lty = 3)\n    segments(k_sd, 0, k_sd, heights, lty = 3)\n    arrows(-k_sd, heights, k_sd, heights, code = 3, length = 0.07)\n    text(0, heights, labels = sprintf(\"%.1f%%\", 100 * normal_probs), pos = 3)\n  } else {\n    # 以 170 为一条组界，组距 0.25 厘米，三幅图共用坐标尺度。\n    samples <- list(means_25, means_100, means_400)\n    limits <- range(unlist(samples))\n    breaks <- seq(floor(limits[1]), ceiling(limits[2]), by = 0.25)\n    histograms <- lapply(samples, hist, breaks = breaks, plot = FALSE)\n    upper <- max(vapply(histograms, function(h) max(h$density), numeric(1)))\n    old_layout <- par(mfrow = c(3, 1), mar = c(2.8, 4, 1.8, 1), mgp = c(1.6, 0.5, 0))\n    on.exit(par(old_layout), add = TRUE, after = FALSE)\n    for (i in seq_along(histograms)) {\n      plot(histograms[[i]], freq = FALSE, ylim = c(0, 1.08 * upper),\n           main = paste(\"样本量 =\", sizes[i]), col = \"#099BE5\", border = \"white\",\n           xlab = \"样本均值（厘米）\", ylab = \"密度\")\n      abline(v = population_mean, lty = 2, lwd = 2, col = blue)\n    }\n  }\n  invisible(NULL)\n}"
   ]
  ]
 },
 {
  "id": "ch03",
  "title": "数据的描述性分析",
  "sections": [
   "数据的初步描述",
   "数据分布的数值特征",
   "分组描述统计",
   "缺失值与异常值",
   "变量间的相关分析",
   "综合案例：AFL 比赛胜分差的描述性分析"
  ],
  "sec": 2,
  "name": "比分差距怎样概括",
  "task": "计算 AFL 胜分差的均值、中位数和 10% 截尾均值。删去最大的一场后，哪个量变化最大？",
  "starter": "afl_margins <- read.csv(\"data/afl-margins.csv\")$margin\nx <- afl_margins\nprint(summary(x))\nx2 <- x[-which.max(x)]\n# TODO 用 mean(x, trim = 0.1) 等函数比较两组数据。",
  "packages": [
   "dplyr",
   "e1071",
   "ggplot2",
   "scales",
   "showtext",
   "tidyr"
  ],
  "question": "一场典型的 AFL 比赛相差多少分？",
  "data": "data 下的 AFL、临床试验、睡眠和学习等 .Rdata 文件",
  "setup": "# 运行准备 ----\nif (!interactive()) {\n  desc_plot_file <- file.path(tempdir(), \"chapter03-plots.pdf\")\n  grDevices::pdf(desc_plot_file, width = 8, height = 6)\n}\n\nrequired_packages <- c(\"dplyr\", \"tidyr\", \"ggplot2\", \"e1071\", \"showtext\", \"scales\")\nmissing_packages <- required_packages[\n  !vapply(required_packages, requireNamespace, logical(1), quietly = TRUE)\n]\nif (length(missing_packages) > 0) {\n  stop(\"请先安装以下 R 包：\", paste(missing_packages, collapse = \", \"))\n}\n\nsource(\"setup.R\")\nlibrary(dplyr)\nlibrary(tidyr)\nlibrary(ggplot2)\nset.seed(123)",
  "snippets": [
   [
    28,
    73,
    "# 3.1  数据的初步描述 ----\n# 载入比赛记录并辨认观测单位。\nprint(as.data.frame(data.frame(数据对象 = c(\"afl.margins、afl.finalists\", \"clin.trial\",\n    \"parenthood、parenthood2\", \"effort\", \"work\"), 案例属性 = c(\"真实 AFL 比赛记录的教学快照\",\n    rep(\"教学构造数据\", 4)), 本章用途 = c(\"单变量描述主线、异常值识别\",\n    \"分组汇总与第 4 章过渡\", \"散点图、相关、缺失值\", \"线性与单调关联的对比\",\n    \"数值变量筛选和相关矩阵\"), 结果说明 = c(\"仅描述所记录赛季或时期，不外推到其他赛事\",\n    \"不支持现实药物或心理治疗结论\", \"不支持睡眠对情绪的因果结论\",\n    \"仅演示线性关系和单调关系的区别\", \"星期、日期序号等字段不自动适合相关分析\"),\n    check.names = FALSE)), row.names = FALSE)\n\nload(\"data/aflsmall.Rdata\")\nafl_margins <- afl.margins\nafl_finalists <- afl.finalists\n\nstopifnot(\n  is.numeric(afl_margins),\n  length(afl_margins) == 176L,\n  is.factor(afl_finalists),\n  length(afl_finalists) == 400L,\n  !anyNA(afl_margins)\n)\n\nafl_data <- data.frame(margin = afl_margins)\n\nprint(ggplot(afl_data, aes(x = margin)) +\n  geom_histogram(\n    binwidth = 10,\n    boundary = 0,\n    fill = book_blue,\n    color = \"white\"\n  ) +\n  geom_vline(\n    xintercept = median(afl_margins),\n    color = book_ink,\n    linewidth = 1.1,\n    linetype = \"dashed\"\n  ) +\n  labs(\n    x = \"胜分差（分）\",\n    y = \"比赛场数\",\n    caption = \"虚线表示样本中位数\"\n  ) +\n  theme_book()\n)"
   ],
   [
    74,
    278,
    "# 3.2  数据分布的数值特征 ----\n# 沿用 afl_margins，比对均值、中位数、5% 截尾均值和离散指标。\n\n# 3.2.1  集中趋势的度量 ----\nlocation_check <- c(mean = mean(afl_margins), median = median(afl_margins))\nquartile_check <- quantile(afl_margins, c(0.25, 0.75), type = 7)\n\nfrequency_table <- table(afl_margins)\nmode_values <- as.numeric(names(frequency_table)[\n  frequency_table == max(frequency_table)\n])\n\nafl_location <- data.frame(\n  统计量 = c(\"样本均值\", \"中位数\", \"5% 截尾均值\", \"众数\"),\n  估计值 = c(\n    mean(afl_margins),\n    median(afl_margins),\n    mean(afl_margins, trim = 0.05),\n    mode_values[1]\n  ),\n  单位 = \"分\",\n  含义 = c(\n    \"使用全部观测，受大比分比赛影响\",\n    \"排序后的中间位置，对极端值较稳健\",\n    \"两端各截去 5% 后的均值\",\n    paste0(\"出现 \", max(frequency_table), \" 次\")\n  )\n)\n\nprint(as.data.frame(afl_location), row.names = FALSE)\n\n# 练习改用每端 10% 截尾，保留此处正文示例的 5%。\n\n# 3.2.2  离散程度的度量 ----\nrms_examples <- list(nonzero_mean = c(0, 1), centered = c(-1, 1))\nrms_checks <- vapply(rms_examples, function(values) {\n  n_values <- length(values)\n  rms_squared <- mean(values^2)\n  central_moment <- mean((values - mean(values))^2)\n  isTRUE(all.equal(rms_squared, central_moment + mean(values)^2)) &&\n    isTRUE(all.equal(\n      rms_squared,\n      (n_values - 1) / n_values * var(values) + mean(values)^2\n    ))\n}, logical(1))\nstopifnot(\n  all(rms_checks),\n  isTRUE(all.equal(sqrt(mean(rms_examples$nonzero_mean^2)),\n                   sd(rms_examples$nonzero_mean))),\n  sqrt(mean(rms_examples$centered^2)) == 1,\n  isTRUE(all.equal(sd(rms_examples$centered), sqrt(2)))\n)\n\nafl_spread <- data.frame(\n  统计量 = c(\n    \"极差\", \"四分位间距（IQR）\", \"样本方差\",\n    \"样本标准差\", \"平均绝对偏差\", \"未缩放 MAD\", \"正态一致性 MAD\"\n  ),\n  估计值 = c(\n    diff(range(afl_margins)),\n    IQR(afl_margins),\n    var(afl_margins),\n    sd(afl_margins),\n    mean(abs(afl_margins - mean(afl_margins))),\n    mad(afl_margins, constant = 1),\n    mad(afl_margins)\n  ),\n  单位 = c(\"分\", \"分\", \"分²\", \"分\", \"分\", \"分\", \"分\")\n)\n\nprint(as.data.frame(afl_spread), row.names = FALSE)\n\nafl_mean <- mean(afl_margins)\nafl_sd <- sd(afl_margins)\nafl_lower <- afl_mean - afl_sd\nafl_upper <- afl_mean + afl_sd\nwithin_one_sd <- mean(\n  afl_margins >= afl_lower & afl_margins <= afl_upper\n)\n\nprint(ggplot(afl_data, aes(x = margin)) +\n  annotate(\n    \"rect\",\n    xmin = afl_lower,\n    xmax = afl_upper,\n    ymin = -Inf,\n    ymax = Inf,\n    fill = book_pale,\n    alpha = 0.85\n  ) +\n  geom_histogram(\n    binwidth = 10,\n    boundary = 0,\n    fill = book_blue,\n    color = \"white\"\n  ) +\n  geom_vline(\n    xintercept = afl_mean,\n    color = book_ink,\n    linewidth = 1.1\n  ) +\n  labs(\n    x = \"胜分差（分）\",\n    y = \"比赛场数\",\n    caption = paste0(\n      \"阴影为样本均值 ± 1 个样本标准差\\n范围内比例 = \",\n      sprintf(\"%.1f%%\", 100 * within_one_sd)\n    )\n  ) +\n  theme_book()\n)\n\n# 3.2.3  分布形态的度量 ----\nafl_shape <- data.frame(\n  指标 = c(\"修正样本偏度 G1\", \"修正样本超额峰度 G2\"),\n  估计值 = c(\n    e1071::skewness(afl_margins, type = 2),\n    e1071::kurtosis(afl_margins, type = 2)\n  ),\n  实现 = c(\n    \"e1071::skewness(type = 2)\",\n    \"e1071::kurtosis(type = 2)\"\n  )\n)\n\nprint(as.data.frame(afl_shape), row.names = FALSE)\n\nset.seed(20260715)\nshape_data <- data.frame(\n  distribution = rep(\n    c(\"近似正态\", \"右偏\", \"对称重尾\"),\n    each = 5000\n  ),\n  value = c(\n    rnorm(5000),\n    rexp(5000),\n    rt(5000, df = 5)\n  )\n) |>\n  group_by(distribution) |>\n  mutate(value = as.numeric(scale(value))) |>\n  ungroup()\n\nprint(ggplot(\n  shape_data,\n  aes(x = value, color = distribution, fill = distribution)\n) +\n  geom_density(alpha = 0.12, linewidth = 1.1) +\n  coord_cartesian(xlim = c(-5, 5)) +\n  scale_x_continuous(breaks = c(-4, 0, 4)) +\n  facet_wrap(~ distribution, nrow = 1) +\n  scale_color_book(guide = \"none\") +\n  scale_fill_book(guide = \"none\") +\n  labs(\n    x = \"标准化取值\",\n    y = \"密度\",\n    caption = \"每组5000个模拟值，均在样本内标准化\\n用全部观测估计密度，显示范围为 −5 至 5\"\n  ) +\n  theme_book()\n)\n\n# 3.2.4  数据的标准化 ----\nafl_standardized <- as.numeric(scale(afl_margins))\nstopifnot(\n  abs(mean(afl_standardized)) < 1e-12,\n  isTRUE(all.equal(sd(afl_standardized), 1)),\n  isTRUE(all.equal(\n    sqrt(mean(afl_standardized^2)),\n    sqrt((length(afl_margins) - 1) / length(afl_margins))\n  ))\n)\n\nz_examples <- data.frame(\n  量表 = c(\"暴躁程度\", \"外向性\"),\n  原始得分 = c(35, 2),\n  参照总体均值 = c(17, 13),\n  参照总体标准差 = c(5, 4)\n) |>\n  mutate(\n    z_score = (原始得分 - 参照总体均值) / 参照总体标准差,\n    percentile = pnorm(z_score)\n  ) |>\n  rename(\n    标准分 = z_score,\n    正态模型累计概率 = percentile\n  )\n\nprint(as.data.frame(z_examples), row.names = FALSE)\n\nafl_overview <- data.frame(\n  变量 = \"2010 赛季主客场比赛胜分差\",\n  样本量 = length(afl_margins),\n  缺失数 = sum(is.na(afl_margins)),\n  均值 = mean(afl_margins),\n  标准差 = sd(afl_margins),\n  中位数 = median(afl_margins),\n  四分位间距 = IQR(afl_margins),\n  最小值 = min(afl_margins),\n  最大值 = max(afl_margins)\n)\n\nprint(as.data.frame(mutate(pivot_longer(select(afl_overview, -变量), everything(), names_to = \"指标\",\n    values_to = \"数值\"), 数值 = if_else(指标 %in% c(\"样本量\", \"缺失数\"), sprintf(\"%.0f\",\n    数值), sprintf(\"%.2f\", 数值)))), row.names = FALSE)"
   ],
   [
    279,
    353,
    "# 3.3  分组描述统计 ----\n# 载入临床试验数据，比较各组人数和平均改善量。\nlibrary(dplyr)\nload(\"data/clinicaltrial.Rdata\")\n\nclinical_trial <- clin.trial |>\n  transmute(\n    drug = recode(\n      as.character(drug),\n      placebo = \"安慰剂\",\n      anxifree = \"Anxifree\",\n      joyzepam = \"Joyzepam\"\n    ),\n    therapy = recode(\n      as.character(therapy),\n      no.therapy = \"无心理治疗\",\n      CBT = \"认知行为治疗\"\n    ),\n    mood_gain = mood.gain\n  )\n\nstopifnot(\n  nrow(clinical_trial) == 18L,\n  !anyNA(clinical_trial),\n  all(table(clinical_trial$drug, clinical_trial$therapy) == 3L)\n)\n\nclinical_summary <- clinical_trial |>\n  group_by(drug, therapy) |>\n  summarise(\n    sample_size = n(),\n    mean_gain = mean(mood_gain),\n    sd_gain = sd(mood_gain),\n    median_gain = median(mood_gain),\n    .groups = \"drop\"\n  )\n\n# 仅调整正式表的显示名称，不改变分组统计结果。\nclinical_summary <- clinical_summary |>\n  rename(\n    药物 = drug, 治疗方式 = therapy, 样本量 = sample_size,\n    平均改善量 = mean_gain, 标准差 = sd_gain, 中位数 = median_gain\n  )\n\nprint(as.data.frame(clinical_summary), row.names = FALSE)\n\nprint(ggplot(\n  clinical_trial,\n  aes(x = drug, y = mood_gain, color = therapy)\n) +\n  geom_point(\n    position = position_jitterdodge(\n      jitter.width = 0.08,\n      dodge.width = 0.55,\n      seed = 20261021\n    ),\n    size = 2.15, alpha = 0.75\n  ) +\n  stat_summary(\n    fun = mean,\n    geom = \"point\",\n    position = position_dodge(width = 0.55),\n    show.legend = FALSE, shape = 18,\n    size = 4.0\n  ) +\n  scale_color_book() +\n  labs(\n    x = \"药物组\",\n    y = \"情绪改善量\\n（教学评分）\",\n    color = \"治疗方式\",\n    caption = \"圆点为观测，菱形为样本均值；每个组合 n = 3\"\n  ) +\n  theme_book()\n)"
   ],
   [
    354,
    455,
    "# 3.4  缺失值与异常值 ----\n# 先完成 3.1，再检查缺失位置及四分位距规则标记的记录。\n\n# 3.4.1  缺失值的识别与处理 ----\nload(\"data/parenthood2.Rdata\")\n\nparenthood_missing <- parenthood2 |>\n  transmute(\n    adult_sleep = dan.sleep,\n    infant_sleep = baby.sleep,\n    irritability = dan.grump,\n    day = day\n  )\n\nmissing_summary <- data.frame(\n  variable = names(parenthood_missing),\n  missing_count = vapply(\n    parenthood_missing,\n    function(x) sum(is.na(x)),\n    integer(1)\n  ),\n  total_count = nrow(parenthood_missing)\n) |>\n  mutate(\n    missing_percent = 100 * missing_count / total_count,\n    variable = recode(\n      variable,\n      adult_sleep = \"成人睡眠\\n（小时）\",\n      infant_sleep = \"婴儿睡眠\\n（小时）\",\n      irritability = \"烦躁评分\\n（0—100）\",\n      day = \"日期序号\"\n    )\n  ) |>\n  rename(\n    变量 = variable,\n    缺失数 = missing_count,\n    总观测数 = total_count,\n    缺失比例 = missing_percent\n  )\n\nprint(as.data.frame(setNames(as.data.frame(missing_summary), c(\"变量\", \"缺失数\", \"总观测数\",\n    \"缺失比例（%）\"))), row.names = FALSE)\n\npartial_scores <- c(10, 20, NA, 30)\nprint(mean(partial_scores, na.rm = TRUE))\n\n# 3.4.2  异常值的识别与处理 ----\nafl_q1 <- unname(quantile(afl_margins, 0.25, type = 7))\nafl_q3 <- unname(quantile(afl_margins, 0.75, type = 7))\nafl_iqr <- IQR(afl_margins, type = 7)\nafl_lower_fence <- afl_q1 - 1.5 * afl_iqr\nafl_upper_fence <- afl_q3 + 1.5 * afl_iqr\nafl_flagged <- afl_margins[\n  afl_margins < afl_lower_fence |\n    afl_margins > afl_upper_fence\n]\n\nafl_outlier_summary <- data.frame(\n  下界 = afl_lower_fence,\n  上界 = afl_upper_fence,\n  标记数 = length(afl_flagged),\n  标记取值 = paste(sort(afl_flagged), collapse = \"、\")\n)\n\nprint(as.data.frame(afl_outlier_summary), row.names = FALSE)\n\nafl_outlier_data <- afl_data |>\n  mutate(\n    review_status = if_else(\n      margin < afl_lower_fence | margin > afl_upper_fence,\n      \"IQR 规则标记\",\n      \"未标记\"\n    )\n  )\n\nprint(ggplot(afl_outlier_data, aes(x = margin, y = \"2010 赛季\")) +\n  geom_boxplot(\n    fill = book_pale,\n    alpha = 0.45,\n    width = 0.32,\n    outlier.shape = NA\n  ) +\n  geom_point(\n    aes(color = review_status, shape = review_status),\n    position = position_jitter(width = 0, height = 0.05, seed = 20261022),\n    size = 1.9, alpha = 0.74\n  ) +\n  scale_shape_manual(values = c(\"IQR 规则标记\" = 17, \"未标记\" = 16)) +\n  scale_color_manual(\n    values = c(\n      \"IQR 规则标记\" = book_orange,\n      \"未标记\" = book_line\n    )\n  ) +\n  labs(\n    x = \"胜分差（分）\",\n    y = NULL,\n    color = \"核查状态\", shape = \"核查状态\"\n  ) +\n  theme_book()\n)"
   ],
   [
    456,
    769,
    "# 3.5  变量间的相关分析 ----\n# 沿用 3.4 的缺失数据，对照成对与整行删除的相关矩阵。\n\n# 3.5.1  散点图与变量间的关系 ----\nload(\"data/parenthood.Rdata\")\n\nparenthood_data <- parenthood |>\n  transmute(\n    adult_sleep = dan.sleep,\n    infant_sleep = baby.sleep,\n    irritability = dan.grump,\n    day = day\n  )\n\nstopifnot(\n  nrow(parenthood_data) == 100L,\n  !anyNA(parenthood_data)\n)\n\nparenthood_variables <- parenthood_data |>\n  select(adult_sleep, infant_sleep, irritability)\n\nparenthood_labels <- c(\n  adult_sleep = \"成人睡眠时长（小时）\",\n  infant_sleep = \"婴儿睡眠时长（小时）\",\n  irritability = \"成人烦躁评分\"\n)\n\nparenthood_overview <- do.call(\n  rbind,\n  lapply(names(parenthood_variables), function(variable_name) {\n    values <- parenthood_variables[[variable_name]]\n    data.frame(\n      变量 = unname(parenthood_labels[variable_name]),\n      样本量 = sum(!is.na(values)),\n      均值 = mean(values),\n      标准差 = sd(values),\n      中位数 = median(values),\n      四分位间距 = IQR(values),\n      最小值 = min(values),\n      最大值 = max(values)\n    )\n  })\n)\n\nprint(as.data.frame(pivot_wider(mutate(pivot_longer(parenthood_overview, -变量, names_to = \"指标\",\n    values_to = \"数值\"), 数值 = if_else(指标 == \"样本量\", sprintf(\"%.0f\", 数值),\n    sprintf(\"%.2f\", 数值))), names_from = 变量, values_from = 数值)), row.names = FALSE)\n\nparenthood_long <- parenthood_variables |>\n  pivot_longer(\n    cols = everything(),\n    names_to = \"variable\",\n    values_to = \"value\"\n  ) |>\n  mutate(\n    variable = recode(\n      variable,\n      adult_sleep = \"成人睡眠\\n（小时）\",\n      infant_sleep = \"婴儿睡眠\\n（小时）\",\n      irritability = \"烦躁评分\\n（0—100）\"\n    )\n  )\n\nprint(ggplot(parenthood_long, aes(x = value)) +\n  geom_histogram(\n    bins = 12,\n    fill = book_blue,\n    color = \"white\"\n  ) +\n  facet_wrap(~ variable, scales = \"free\", nrow = 1) +\n  scale_x_continuous(breaks = scales::breaks_pretty(n = 3)) +\n  labs(x = \"观测值\", y = \"频数\") +\n  theme_book()\n)\n\nparenthood_association <- bind_rows(\n  parenthood_data |>\n    transmute(\n      predictor = \"成人睡眠时长\",\n      sleep_hours = adult_sleep,\n      irritability = irritability\n    ),\n  parenthood_data |>\n    transmute(\n      predictor = \"婴儿睡眠时长\",\n      sleep_hours = infant_sleep,\n      irritability = irritability\n    )\n)\n\nprint(ggplot(\n  parenthood_association,\n  aes(x = sleep_hours, y = irritability)\n) +\n  geom_point(size = 2.25, color = book_blue, alpha = 0.72) +\n  geom_smooth(\n    method = \"lm\",\n    formula = y ~ x,\n    se = FALSE,\n    color = book_ink\n  ) +\n  facet_wrap(~ predictor, scales = \"free_x\", nrow = 1) +\n  scale_x_continuous(breaks = scales::breaks_pretty(n = 3)) +\n  labs(\n    x = \"睡眠时长（小时）\",\n    y = \"成人烦躁评分\"\n  ) +\n  theme_book()\n)\n\n# 3.5.2  协方差与皮尔逊相关系数 ----\nparenthood_pairs <- combn(\n  names(parenthood_variables),\n  2,\n  simplify = FALSE\n)\n\nparenthood_correlations <- do.call(\n  rbind,\n  lapply(parenthood_pairs, function(pair_names) {\n    data.frame(\n      变量一 = unname(parenthood_labels[pair_names[1]]),\n      变量二 = unname(parenthood_labels[pair_names[2]]),\n      样本量 = sum(complete.cases(\n        parenthood_variables[pair_names]\n      )),\n      `皮尔逊相关` = cor(\n        parenthood_variables[[pair_names[1]]],\n        parenthood_variables[[pair_names[2]]]\n      )\n    )\n  })\n)\n\nprint(as.data.frame(parenthood_correlations), row.names = FALSE)\n\n# 3.5.3  相关系数的局限性 ----\nanscombe_long <- data.frame(\n  set = rep(1:4, each = nrow(anscombe)),\n  x = unlist(anscombe[paste0(\"x\", 1:4)], use.names = FALSE),\n  y = unlist(anscombe[paste0(\"y\", 1:4)], use.names = FALSE)\n) |>\n  mutate(set = paste0(\"数据组 \", set))\n\nanscombe_summary <- anscombe_long |>\n  group_by(set) |>\n  summarise(\n    mean_x = mean(x),\n    mean_y = mean(y),\n    sd_x = sd(x),\n    sd_y = sd(y),\n    pearson_r = cor(x, y),\n    .groups = \"drop\"\n  ) |>\n  rename(\n    数据组 = set,\n    X均值 = mean_x,\n    Y均值 = mean_y,\n    X标准差 = sd_x,\n    Y标准差 = sd_y,\n    `皮尔逊相关` = pearson_r\n  )\n\nprint(as.data.frame(anscombe_summary), row.names = FALSE)\n\nprint(ggplot(anscombe_long, aes(x = x, y = y)) +\n  geom_point(size = 2.25, color = book_blue) +\n  geom_smooth(\n    method = \"lm\",\n    formula = y ~ x,\n    se = FALSE,\n    color = book_ink\n  ) +\n  facet_wrap(~ set, nrow = 2) +\n  labs(x = \"X\", y = \"Y\") +\n  theme_book()\n)\n\n# 3.5.4  斯皮尔曼秩相关系数 ----\nload(\"data/effort.Rdata\")\neffort_data <- effort |>\n  transmute(\n    study_hours = hours,\n    grade = grade\n  )\nstopifnot(nrow(effort_data) == 10L, !anyNA(effort_data))\n\neffort_sorted <- effort_data |>\n  arrange(study_hours)\n\nprint(ggplot(effort_data, aes(x = study_hours, y = grade)) +\n  geom_point(size = 2.25, color = book_blue) +\n  geom_line(\n    data = effort_sorted,\n    color = book_line,\n    linewidth = 1.1\n  ) +\n  geom_smooth(\n    method = \"lm\",\n    formula = y ~ x,\n    se = FALSE,\n    color = book_ink,\n    linetype = \"dashed\"\n  ) +\n  labs(\n    x = \"学习时间（小时）\",\n    y = \"成绩\",\n    caption = \"实线按学习时间连接观测；虚线为线性拟合\"\n  ) +\n  theme_book()\n)\n\neffort_pearson <- cor(\n  effort_data$study_hours, effort_data$grade\n)\neffort_spearman <- cor(\n  effort_data$study_hours, effort_data$grade, method = \"spearman\"\n)\n\neffort_correlations <- data.frame(\n  方法 = c(\"皮尔逊相关\", \"斯皮尔曼秩相关\"),\n  估计值 = c(\n    cor(effort_data$study_hours, effort_data$grade),\n    cor(\n      effort_data$study_hours,\n      effort_data$grade,\n      method = \"spearman\"\n    )\n  ),\n  描述对象 = c(\"线性关联\", \"单调关联（基于秩次）\")\n)\n\nprint(as.data.frame(effort_correlations), row.names = FALSE)\n\nload(\"data/work.Rdata\")\nwork_numeric <- work |>\n  transmute(\n    hours = hours,\n    tasks = tasks,\n    pay = pay\n  )\n\nwork_labels <- c(\n  hours = \"工作时长\",\n  tasks = \"任务数\",\n  pay = \"报酬\"\n)\nwork_pairs <- combn(names(work_numeric), 2, simplify = FALSE)\n\nwork_correlations <- do.call(\n  rbind,\n  lapply(work_pairs, function(pair_names) {\n    data.frame(\n      变量一 = unname(work_labels[pair_names[1]]),\n      变量二 = unname(work_labels[pair_names[2]]),\n      样本量 = sum(complete.cases(work_numeric[pair_names])),\n      `皮尔逊相关` = cor(\n        work_numeric[[pair_names[1]]],\n        work_numeric[[pair_names[2]]]\n      ),\n      `斯皮尔曼秩相关` = cor(\n        work_numeric[[pair_names[1]]],\n        work_numeric[[pair_names[2]]],\n        method = \"spearman\"\n      )\n    )\n  })\n)\n\nprint(as.data.frame(mutate(work_correlations, across(c(皮尔逊相关, 斯皮尔曼秩相关),\n    function(x) sprintf(\"%.3f\", x)))), row.names = FALSE)\n\n# 3.5.5  相关分析中的缺失值处理 ----\nmissing_cor_data <- parenthood_missing |>\n  select(adult_sleep, infant_sleep, irritability)\n\nvariable_labels <- c(\n  adult_sleep = \"成人睡眠时长\",\n  infant_sleep = \"婴儿睡眠时长\",\n  irritability = \"成人烦躁评分\"\n)\nvariable_pairs <- combn(\n  names(missing_cor_data),\n  2,\n  simplify = FALSE\n)\nall_complete <- complete.cases(missing_cor_data)\n\nmissing_cor_comparison <- do.call(\n  rbind,\n  lapply(variable_pairs, function(pair_names) {\n    x <- missing_cor_data[[pair_names[1]]]\n    y <- missing_cor_data[[pair_names[2]]]\n    pair_complete <- complete.cases(x, y)\n    data.frame(\n      变量一 = unname(variable_labels[pair_names[1]]),\n      变量二 = unname(variable_labels[pair_names[2]]),\n      完整案例样本量 = sum(all_complete),\n      完整案例相关 = cor(x[all_complete], y[all_complete]),\n      逐对样本量 = sum(pair_complete),\n      逐对相关 = cor(x[pair_complete], y[pair_complete])\n    )\n  })\n)\n\nprint(as.data.frame(missing_cor_comparison), row.names = FALSE)\n\ncor_variables <- select(\n  parenthood_missing, adult_sleep, infant_sleep, irritability\n)\ncor_complete <- cor(cor_variables, use = \"complete.obs\")\ncor_pairwise <- cor(cor_variables, use = \"pairwise.complete.obs\")"
   ],
   [
    770,
    796,
    "# 3.6  综合案例：AFL 比赛胜分差的描述性分析 ----\n# 沿用 3.1 和 3.4 的记录与界限，比较保留和暂排极端值的结果。\nafl_retained <- afl_margins[\n  afl_margins >= afl_lower_fence & afl_margins <= afl_upper_fence\n]\nafl_mean_shift <- mean(afl_margins) - mean(afl_retained)\nafl_median_shift <- median(afl_margins) - median(afl_retained)\n\nafl_sensitivity <- bind_rows(\n  data.frame(rule = \"保留全部记录\", value = afl_margins),\n  data.frame(rule = \"暂排两个标记记录\", value = afl_retained)\n) |>\n  group_by(rule) |>\n  summarise(\n    sample_size = n(), mean_margin = mean(value),\n    sd_margin = sd(value), median_margin = median(value),\n    iqr_margin = IQR(value, type = 7), .groups = \"drop\"\n  ) |>\n  rename(处理 = rule, 场数 = sample_size, 均值 = mean_margin,\n         标准差 = sd_margin, 中位数 = median_margin,\n         四分位间距 = iqr_margin)\n\nprint(as.data.frame(afl_sensitivity), row.names = FALSE)\nif (!interactive()) {\n  grDevices::dev.off()\n  message(\"图形临时文件：\", desc_plot_file)\n}"
   ]
  ]
 },
 {
  "id": "ch04",
  "title": "方差分析",
  "sections": [
   "方差分析概述",
   "单因素方差分析",
   "双因素方差分析",
   "综合案例：螺栓抗拉强度的方差分析"
  ],
  "sec": 2,
  "name": "比较三种淬火温度",
  "task": "先检验三组均值是否相同，再查看两两比较区间。能否只凭总体检验选出最佳温度？",
  "starter": "quench_data <- data.frame(\n  temp_800 = c(57.8, 58.5, 59.2, 57.5, 58.9, 58.2, 57.9, 59.1, 58.4, 58.7),\n  temp_850 = c(60.1, 59.8, 61.2, 60.5, 59.9, 60.8, 60.3, 61.0, 60.2, 60.6),\n  temp_900 = c(58.9, 60.2, 58.4, 59.7, 58.1, 59.3, 58.8, 59.5, 58.6, 59.1)\n)\nquench_long <- stack(quench_data)\nnames(quench_long) <- c(\"hardness\", \"temperature\")\naov_quench <- aov(hardness ~ temperature, data = quench_long)\nprint(summary(aov_quench))\n# TODO 对 aov_quench 运行 TukeyHSD，找出区间不含零的组对。",
  "packages": [
   "broom",
   "car",
   "dplyr",
   "ggplot2",
   "showtext",
   "tidyr"
  ],
  "question": "总体检验显著，能直接推荐一种温度吗？",
  "data": "脚本内的淬火、表面粗糙度、硬度和螺栓数据",
  "setup": "# 运行准备 ----\nrequired_packages <- c(\"dplyr\", \"tidyr\", \"ggplot2\", \"broom\", \"car\", \"showtext\")\nmissing_packages <- required_packages[\n  !vapply(required_packages, requireNamespace, logical(1), quietly = TRUE)\n]\nif (length(missing_packages) > 0) {\n  stop(\"请先安装本章缺少的包：\", paste(missing_packages, collapse = \", \"))\n}\nsource(\"setup.R\")\nlibrary(dplyr)\nlibrary(tidyr)\nlibrary(ggplot2)\nlibrary(broom)\n# 表格沿用全书风格，按目标格式输出；宽表在PDF中限制在正文宽度内。",
  "snippets": [
   [
    23,
    101,
    "# 4.1  方差分析概述 ----\n# 把原始宽表转成长表，比较组内和组间波动。\n# 表　不同淬火温度下的零件硬度测量值（单位：HRC）\n\n# 构建原始宽表数据\nquench_data <- data.frame(\n  temp_800 = c(57.8, 58.5, 59.2, 57.5, 58.9, 58.2, 57.9, 59.1, 58.4, 58.7),\n  temp_850 = c(60.1, 59.8, 61.2, 60.5, 59.9, 60.8, 60.3, 61.0, 60.2, 60.6),\n  temp_900 = c(58.9, 60.2, 58.4, 59.7, 58.1, 59.3, 58.8, 59.5, 58.6, 59.1)\n)\n\nquench_display <- quench_data |>\n  mutate(试验序号 = row_number(), .before = 1)\nprint(as.data.frame(setNames(as.data.frame(quench_display), c(\"组内序号\", \"800°C\", \"850°C\",\n    \"900°C\"))), row.names = FALSE)\n\n# 4.1.1  方差分析的基本概念 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 4.1.2  方差分析的基本思想 ----\nquench_long <- quench_data |>\n  pivot_longer(\n    cols = starts_with(\"temp\"),\n    names_to = \"temperature\",\n    values_to = \"hardness\"\n  ) |>\n  mutate(\n    temperature = factor(\n      sub(\"temp_\", \"\", temperature),\n      levels = c(\"800\", \"850\", \"900\"),\n      labels = c(\"800°C\", \"850°C\", \"900°C\")\n    )\n  )\n\n# 表　各淬火温度下的零件硬度描述性统计\n\ndesc_stats_quench <- quench_long |>\n  group_by(temperature) |>\n  summarise(\n    样本量 = n(),\n    均值 = round(mean(hardness), 2),\n    标准差 = round(sd(hardness), 2),\n    最小值 = min(hardness),\n    最大值 = max(hardness),\n    .groups = \"drop\"\n  )\n\nprint(as.data.frame(setNames(as.data.frame(desc_stats_quench), c(\"淬火温度\", \"样本量\",\n    \"均值（HRC）\", \"标准差（HRC）\", \"最小值（HRC）\", \"最大值（HRC）\"))),\n    row.names = FALSE)\n\n# 图　不同淬火温度下零件硬度的箱线图\n\nprint(\n  ggplot(quench_long, aes(x = temperature, y = hardness)) +\n    geom_boxplot(\n      aes(fill = temperature),\n      colour = book_ink, width = 0.54,\n      linewidth = 0.55,\n      outlier.shape = NA\n    ) +\n    geom_jitter(\n      position = position_jitter(width = 0.1, seed = 401),\n      alpha = 0.8, shape = 21, fill = book_ink,\n      size = 1.95, color = \"white\"\n    ) +\n    theme_book() +\n    scale_fill_book() +\n    labs(\n      x = \"淬火温度\",\n      y = \"零件硬度（HRC）\",\n      fill = \"淬火温度\"\n    ) +\n    guides(fill = \"none\")\n)\n\n# 4.1.3  方差分析的基本假定 ----\n# 阅读教材本小节，结合下一段示例理解。"
   ],
   [
    102,
    339,
    "# 4.2  单因素方差分析 ----\n# 使用 quench_long，依次看总体检验、假定、效应量及 Tukey 区间。\n\n# 4.2.1  单因素方差分析模型 ----\n# 表　单因素方差分析的数据结构\nanova_data <- data.frame(\n  水平 = c(\"$A_1$\", \"$A_2$\", \"$\\\\vdots$\", \"$A_r$\"),\n  观测值1 = c(\"$x_{11}$\", \"$x_{21}$\", \"$\\\\vdots$\", \"$x_{r1}$\"),\n  观测值2 = c(\"$x_{12}$\", \"$x_{22}$\", \"$\\\\vdots$\", \"$x_{r2}$\"),\n  观测值3 = c(\"$x_{13}$\", \"$x_{23}$\", \"$\\\\vdots$\", \"$x_{r3}$\"),\n  观测值4 = c(\"$\\\\cdots$\", \"$\\\\cdots$\", \"$\\\\cdots$\", \"$\\\\cdots$\"),\n  观测值5 = c(\"$x_{1n_1}$\", \"$x_{2n_2}$\", \"$\\\\vdots$\", \"$x_{rn_r}$\"),\n  总体分布 = c(\"$N(\\\\mu_1, \\\\sigma^2)$\", \"$N(\\\\mu_2, \\\\sigma^2)$\", \"$\\\\vdots$\", \"$N(\\\\mu_r, \\\\sigma^2)$\")\n)\n\nprint(as.data.frame(setNames(as.data.frame(anova_data), c(\"水平\", rep(\"观测值\", 5), \"总体分布\"))),\n    row.names = FALSE)\n\n# 4.2.2  离差平方和的分解与 F 检验 ----\n# 表　单因素方差分析表\n# 创建方差分析表的数据框\nanova_table <- data.frame(\n  方差来源 = c(\"因素 A\", \"误差\", \"总和\"),\n  自由度 = c(\"$r-1$\", \"$n-r$\", \"$n-1$\"),\n  平方和 = c(\"$S_A$\", \"$S_E$\", \"$S_T$\"),\n  均方 = c(\"$MS_A = \\\\frac{S_A}{r-1}$\", \"$MS_E = \\\\frac{S_E}{n-r}$\", \"\"),\n  `F 比` = c(\"$F = \\\\frac{MS_A}{MS_E}$\", \"\", \"\"),\n  `p 值` = c(\"$p$\", \"\", \"\"),\n  check.names = FALSE\n)\n\nprint(as.data.frame(anova_table), row.names = FALSE)\n\n# 表　转换后的长格式分析数据（前 10 行）\n\nprint(as.data.frame(setNames(as.data.frame(head(quench_long, 10)), c(\"淬火温度\", \"硬度（HRC）\"))),\n    row.names = FALSE)\n\n# 4.2.3  单因素方差分析的 R 实现 ----\n# 后续诊断和多重比较共用这个拟合对象。\naov_quench <- aov(hardness ~ temperature, data = quench_long)\n\n# 表　淬火温度对零件硬度影响的单因素方差分析表\nanova_tidy <- broom::tidy(aov_quench)\nanova_results <- anova_tidy |>\n  transmute(\n    方差来源 = ifelse(term == \"temperature\", \"淬火温度\", \"误差\"),\n    自由度 = df,\n    平方和 = sumsq,\n    均方 = meansq,\n    `F 值` = ifelse(is.na(statistic), \"\", sprintf(\"%.2f\", statistic)),\n    `p 值` = ifelse(is.na(p.value), \"\", format_p_value(p.value))\n  )\n\nss_total_quench <- sum((quench_long$hardness - mean(quench_long$hardness))^2)\nstopifnot(all.equal(sum(anova_tidy$sumsq), ss_total_quench, tolerance = 1e-10))\n\nprint(as.data.frame(setNames(as.data.frame(anova_results), c(\"方差来源\", \"自由度\",\n    \"平方和\", \"均方\", \"F 值\", \"p 值\"))), row.names = FALSE)\n\n# 拟合同一批观测，比较加入组别信息前后的残余波动\nlm_common <- lm(hardness ~ 1, data = quench_long)\nlm_groups <- lm(hardness ~ temperature, data = quench_long)\n\n# 表　共同均值与分组均值模型的残余波动\nmodel_comparison <- data.frame(\n  模型 = c(\"共同均值\", \"分组均值\"),\n  均值参数个数 = c(length(coef(lm_common)), length(coef(lm_groups))),\n  残差自由度 = c(df.residual(lm_common), df.residual(lm_groups)),\n  残余平方和 = c(sum(resid(lm_common)^2), sum(resid(lm_groups)^2))\n)\nprint(as.data.frame(model_comparison), row.names = FALSE)\n\n# 4.2.4  模型假定的检验与诊断 ----\nquench_diagnostics <- broom::augment(aov_quench) |>\n  transmute(\n    fitted = .fitted, residual = .resid,\n    standardized_residual = .std.resid\n  )\n\n# 图　淬火温度模型标准化残差的正态分位数图\nprint(\n  ggplot(quench_diagnostics, aes(sample = standardized_residual)) +\n    stat_qq(color = book_blue, alpha = 0.75, size = 2.5) +\n    stat_qq_line(color = book_ink, linewidth = 0.9) +\n    theme_book() +\n    labs(x = \"正态理论分位数\", y = \"标准化残差\")\n)\n\nshapiro_quench <- shapiro.test(resid(aov_quench))\nbartlett_quench <- bartlett.test(hardness ~ temperature, data = quench_long)\nlevene_quench <- car::leveneTest(\n  hardness ~ temperature,\n  data = quench_long,\n  center = median\n)\n\n# 表　淬火温度模型的残差正态性与方差齐性检查\nassumption_table <- data.frame(\n  检查 = c(\n    \"残差正态性\",\n    \"方差齐性（巴特利特）\",\n    \"方差齐性（中位数莱文）\"\n  ),\n  统计量 = c(\n    unname(shapiro_quench$statistic),\n    unname(bartlett_quench$statistic),\n    unname(levene_quench[1, \"F value\"])\n  ),\n  `p 值` = format_p_value(c(\n    shapiro_quench$p.value,\n    bartlett_quench$p.value,\n    levene_quench[1, \"Pr(>F)\"]\n  )),\n  解释 = c(\n    \"判断是否发现明显偏离正态的证据\",\n    \"在近似正态条件下判断是否发现方差差异证据\",\n    \"以更稳健的离差构造判断是否发现方差差异证据\"\n  ),\n  check.names = FALSE\n)\nprint(as.data.frame(select(assumption_table, -解释)), row.names = FALSE)\n\n# 表　淬火温度数据的均值比较与秩比较\nwelch_quench <- oneway.test(\n  hardness ~ temperature,\n  data = quench_long,\n  var.equal = FALSE\n)\nkruskal_quench <- kruskal.test(hardness ~ temperature, data = quench_long)\n\nsensitivity_table <- data.frame(\n  方法 = c(\"韦尔奇 单因素方差分析\", \"克鲁斯卡尔–沃利斯 秩和检验\"),\n  主要目标 = c(\n    \"允许方差不同的均值比较\",\n    \"比较各组观测值的秩\"\n  ),\n  统计量 = c(unname(welch_quench$statistic), unname(kruskal_quench$statistic)),\n  `p 值` = format_p_value(c(welch_quench$p.value, kruskal_quench$p.value)),\n  check.names = FALSE\n)\n\nprint(as.data.frame(sensitivity_table), row.names = FALSE)\n\n# 4.2.5  效应量与总体均值的区间估计 ----\n# 表　淬火温度单因素模型的效应量\nss_between_quench <- anova_tidy$sumsq[anova_tidy$term == \"temperature\"]\nss_error_quench <- anova_tidy$sumsq[anova_tidy$term == \"Residuals\"]\ndf_between_quench <- anova_tidy$df[anova_tidy$term == \"temperature\"]\ndf_error_quench <- anova_tidy$df[anova_tidy$term == \"Residuals\"]\nmse_quench <- anova_tidy$meansq[anova_tidy$term == \"Residuals\"]\n\neta_squared_quench <- ss_between_quench / ss_total_quench\nomega_squared_quench <-\n  (ss_between_quench - df_between_quench * mse_quench) /\n  (ss_total_quench + mse_quench)\n\neffect_size_quench <- data.frame(\n  效应量 = c(\"组间占比\", \"偏倚修正占比\"),\n  估计值 = c(eta_squared_quench, omega_squared_quench),\n  解释 = c(\"样本总平方和中的组间比例\", \"扣除误差均方后的近似偏倚修正比例\")\n)\n\nprint(as.data.frame(select(effect_size_quench, -解释)), row.names = FALSE)\n\nerror_df <- df.residual(aov_quench)\npooled_mse <- sum(residuals(aov_quench)^2) / error_df\nhardness_800 <- quench_long$hardness[\n  quench_long$temperature == \"800°C\"\n]\nmean_800 <- mean(hardness_800)\nse_800 <- sqrt(pooled_mse / length(hardness_800))\nt_critical <- qt(0.975, df = error_df)\nci_800 <- mean_800 + c(-1, 1) * t_critical * se_800\n\n# 图　不同淬火温度下零件硬度的均值及 95% 置信区间\n\nquench_summary <- quench_long |>\n  group_by(temperature) |>\n  summarise(\n    均值 = mean(hardness),\n    样本量 = n(),\n    .groups = \"drop\"\n  ) |>\n  mutate(\n    标准误 = sqrt(mse_quench / 样本量),\n    下限 = 均值 - qt(0.975, df = df_error_quench) * 标准误,\n    上限 = 均值 + qt(0.975, df = df_error_quench) * 标准误\n  )\n\nprint(\n  ggplot(quench_summary, aes(x = temperature, y = 均值)) +\n    geom_jitter(\n      data = quench_long,\n      aes(y = hardness),\n      position = position_jitter(width = 0.1, seed = 402),\n      color = \"gray60\",\n      alpha = 0.5,\n      size = 2.8\n    ) +\n    geom_errorbar(\n      aes(ymin = 下限, ymax = 上限, color = temperature),\n      width = 0.2,\n      linewidth = 1\n    ) +\n    geom_point(\n      aes(color = temperature),\n      size = 3.5\n    ) +\n    theme_book() +\n    scale_color_book() +\n    labs(\n      x = \"淬火温度\",\n      y = \"零件硬度（HRC）\"\n    ) +\n    guides(color = \"none\")\n)\n\n# 4.2.6  均值的多重比较 ----\ntukey_quench <- TukeyHSD(\n  aov_quench, which = \"temperature\", conf.level = 0.95\n)\n\n# 表　淬火温度组均值的图基多重比较\n\ntukey_mat <- tukey_quench$temperature\ntukey_df <- data.frame(\n  比较 = gsub(\"-\", \" − \", rownames(tukey_mat)),\n  均值差 = tukey_mat[, \"diff\"],\n  `同时 95% 区间下限` = tukey_mat[, \"lwr\"],\n  `同时 95% 区间上限` = tukey_mat[, \"upr\"],\n  `调整后 p 值` = format_p_value(tukey_mat[, \"p adj\"]),\n  check.names = FALSE\n)\nstopifnot(all(tukey_mat[, \"lwr\"] * tukey_mat[, \"upr\"] > 0))\n\nprint(as.data.frame(tukey_df), row.names = FALSE)"
   ],
   [
    340,
    698,
    "# 4.3  双因素方差分析 ----\n# 比较无重复与有重复设计，保留简单效应函数供下一节使用。\n\n# 4.3.1  主效应与交互作用 ----\n# 表　不同设备和工艺参数下的零件表面粗糙度数据\n\nsurface_data <- data.frame(\n  设备 = c(\"设备A\", \"设备B\", \"设备C\"),\n  工艺1 = c(1.25, 1.35, 1.40),\n  工艺2 = c(1.18, 1.22, 1.28),\n  工艺3 = c(1.32, 1.30, 1.38),\n  工艺4 = c(1.28, 1.26, 1.32)\n)\n\nprint(as.data.frame(setNames(as.data.frame(surface_data), c(\"设备\", \"工艺1\", \"工艺2\",\n    \"工艺3\", \"工艺4\"))), row.names = FALSE)\n\n# 4.3.2  无重复试验的双因素方差分析 ----\n# 表　无重复试验的双因素方差分析数据\n\ntwo_way_data <- data.frame(\n  因素组合 = c(\"$A_1$\", \"$A_2$\", \"$\\\\vdots$\", \"$A_r$\"),\n  B1 = c(\"$x_{11}$\", \"$x_{21}$\", \"$\\\\vdots$\", \"$x_{r1}$\"),\n  B2 = c(\"$x_{12}$\", \"$x_{22}$\", \"$\\\\vdots$\", \"$x_{r2}$\"),\n  省略号 = c(\"$\\\\cdots$\", \"$\\\\cdots$\", \"$\\\\cdots$\", \"$\\\\cdots$\"),\n  Bs = c(\"$x_{1s}$\", \"$x_{2s}$\", \"$\\\\vdots$\", \"$x_{rs}$\")\n)\n\nprint(as.data.frame(setNames(as.data.frame(two_way_data), c(\"\", \"$B_1$\", \"$B_2$\", \"$\\\\cdots$\",\n    \"$B_s$\"))), row.names = FALSE)\n\n# 表　无重复的加性双因素方差分析表\n\ntwo_way_anova_table <- data.frame(\n  方差来源 = c(\"因素 A\", \"因素 B\", \"加性模型残余\", \"总和\"),\n  自由度 = c(\"$r-1$\", \"$s-1$\", \"$(r-1)(s-1)$\", \"$rs-1$\"),\n  平方和 = c(\"$S_A$\", \"$S_B$\", \"$S_R$\", \"$S_T$\"),\n  均方 = c(\"$MS_A = \\\\frac{S_A}{r-1}$\", \"$MS_B = \\\\frac{S_B}{s-1}$\", \"$MS_R = \\\\frac{S_R}{(r-1)(s-1)}$\", \"\"),\n  `F 比` = c(\"$F_A = \\\\frac{MS_A}{MS_R}$\", \"$F_B = \\\\frac{MS_B}{MS_R}$\", \"\", \"\"),\n  `p 值` = c(\"$p_A$\", \"$p_B$\", \"\", \"\"),\n  check.names = FALSE\n)\n\nprint(as.data.frame(two_way_anova_table), row.names = FALSE)\n\n# 构建表面粗糙度分析数据\nroughness_data <- surface_data |>\n  pivot_longer(\n    cols = starts_with(\"工艺\"),\n    names_to = \"工艺参数\",\n    values_to = \"表面粗糙度\"\n  ) |>\n  mutate(设备 = factor(设备), 工艺参数 = factor(工艺参数))\n# 在交互可忽略的附加条件下，使用加性模型估计误差\nroughness_aov <- aov(表面粗糙度 ~ 设备 + 工艺参数, data = roughness_data)\n\n# 表　无重复的加性双因素方差分析表\nroughness_tidy <- broom::tidy(roughness_aov)\nroughness_residual_ss <- roughness_tidy$sumsq[\n  roughness_tidy$term == \"Residuals\"\n]\nroughness_results <- roughness_tidy |>\n  mutate(\n    方差来源 = dplyr::recode(\n      term,\n      设备 = \"设备\",\n      工艺参数 = \"工艺参数\",\n      Residuals = \"加性模型残余\"\n    ),\n    `条件偏效应量` = ifelse(\n      term == \"Residuals\",\n      NA_real_,\n      sumsq / (sumsq + roughness_residual_ss)\n    )\n  ) |>\n  transmute(\n    方差来源,\n    自由度 = df,\n    平方和 = sumsq,\n    均方 = meansq,\n    `F 值` = ifelse(is.na(statistic), \"\", sprintf(\"%.2f\", statistic)),\n    `p 值` = ifelse(is.na(p.value), \"\", format_p_value(p.value)),\n    `条件偏效应量` = ifelse(is.na(`条件偏效应量`), \"\", sprintf(\"%.3f\", `条件偏效应量`))\n  )\n\n# 输出表格\nprint(as.data.frame(setNames(as.data.frame(roughness_results), c(\"方差来源\", \"自由度\",\n    \"平方和\", \"均方\", \"F 值\", \"p 值\", \"条件偏效应量\"))), row.names = FALSE)\n\n# 4.3.3  有重复试验的双因素方差分析 ----\n# 表　双因素重复试验数据\n# 创建原始数据框\ntwo_factor_table <- data.frame(\n  B1 = c(\n    \"$x_{111}, x_{112}, \\\\ldots, x_{11t}$\",\n    \"$x_{211}, x_{212}, \\\\ldots, x_{21t}$\",\n    \"$\\\\vdots$\",\n    \"$x_{r11}, x_{r12}, \\\\ldots, x_{r1t}$\"\n  ),\n  B2 = c(\n    \"$x_{121}, x_{122}, \\\\ldots, x_{12t}$\",\n    \"$x_{221}, x_{222}, \\\\ldots, x_{22t}$\",\n    \"$\\\\vdots$\",\n    \"$x_{r21}, x_{r22}, \\\\ldots, x_{r2t}$\"\n  ),\n  Bs = c(\n    \"$x_{1s1}, x_{1s2}, \\\\ldots, x_{1st}$\",\n    \"$x_{2s1}, x_{2s2}, \\\\ldots, x_{2st}$\",\n    \"$\\\\vdots$\",\n    \"$x_{rs1}, x_{rs2}, \\\\ldots, x_{rst}$\"\n  )\n)\n# 将行名（因素A）作为第一列\nrow_names <- c(\"$A_1$\", \"$A_2$\", \"$\\\\vdots$\", \"$A_r$\")\ntwo_factor_table <- cbind(因素A = row_names, two_factor_table)\n\n# 输出表格（HTML格式）\nprint(as.data.frame(setNames(as.data.frame(two_factor_table), c(\"因素A\", \"$B_1$\", \"$B_2$\",\n    \"$B_s$\"))), row.names = FALSE)\n\n# 表　有交互作用的双因素方差分析表\n\nanova_table <- data.frame(\n  方差来源 = c(\"因素 A\", \"因素 B\", \"交互效应 A × B\", \"误差\", \"总和\"),\n  自由度 = c(\n    \"$r-1$\",\n    \"$s-1$\",\n    \"$(r-1)(s-1)$\",\n    \"$rs(t-1)$\",\n    \"$rst-1$\"\n  ),\n  平方和 = c(\"$S_A$\", \"$S_B$\", \"$S_{A\\\\times B}$\", \"$S_E$\", \"$S_T$\"),\n  均方 = c(\n    \"$MS_A = \\\\frac{S_A}{r-1}$\",\n    \"$MS_B = \\\\frac{S_B}{s-1}$\",\n    \"$MS_{A\\\\times B} = \\\\frac{S_{A\\\\times B}}{(r-1)(s-1)}$\",\n    \"$MS_E = \\\\frac{S_E}{rs(t-1)}$\",\n    \"\"\n  ),\n  `F 比` = c(\n    \"$F_A = \\\\frac{MS_A}{MS_E}$\",\n    \"$F_B = \\\\frac{MS_B}{MS_E}$\",\n    \"$F_{A\\\\times B} = \\\\frac{MS_{A\\\\times B}}{MS_E}$\",\n    \"\",\n    \"\"\n  ),\n  `p 值` = c(\"$p_A$\", \"$p_B$\", \"$p_{A\\\\times B}$\", \"\", \"\"),\n  check.names = FALSE\n)\n\nprint(as.data.frame(anova_table), row.names = FALSE)\n\n# 表　热处理温度与保温时间的原始硬度数据\n\nhardness_raw <- data.frame(\n  热处理温度 = c(\"200°C\", \"250°C\", \"300°C\"),\n  保温1h = c(\"28.5  29.0  28.8\", \"31.0  30.8  31.2\", \"30.2  30.0  30.5\"),\n  保温2h = c(\"29.2  29.5  29.3\", \"32.5  32.8  32.6\", \"35.0  35.2  35.5\")\n)\n\nhardness_analysis <- hardness_raw |>\n  pivot_longer(\n    cols = starts_with(\"保温\"), names_to = \"time\", values_to = \"hardness\"\n  ) |>\n  separate_longer_delim(hardness, delim = \" \") |>\n  filter(hardness != \"\") |>\n  transmute(\n    hardness = as.numeric(hardness),\n    temp = factor(热处理温度, levels = c(\"200°C\", \"250°C\", \"300°C\")),\n    time = factor(sub(\"保温\", \"\", time), levels = c(\"1h\", \"2h\"))\n  )\nhardness_wide <- hardness_analysis |>\n  group_by(temp, time) |>\n  mutate(replicate = row_number()) |>\n  ungroup() |>\n  pivot_wider(names_from = c(time, replicate), values_from = hardness)\n\nprint(as.data.frame(setNames(as.data.frame(hardness_wide), c(\"温度\", \"1h第1次\", \"1h第2次\",\n    \"1h第3次\", \"2h第1次\", \"2h第2次\", \"2h第3次\"))), row.names = FALSE)\n\n# 表　构建的长格式分析数据（仅展示前 10 行）\nprint(as.data.frame(setNames(as.data.frame(head(hardness_analysis, 10)), c(\"硬度（HRC）\",\n    \"热处理温度\", \"保温时间\"))), row.names = FALSE)\n\n# 拟合有交互作用的双因素方差分析模型\naov_hardness <- aov(hardness ~ temp * time, data = hardness_analysis)\n\n# 图　温度时间模型的残差检查\nhardness_diagnostics <- broom::augment(aov_hardness)\nhardness_qq <- data.frame(\n  x = qnorm(ppoints(nrow(hardness_diagnostics))),\n  y = sort(hardness_diagnostics$.std.resid),\n  panel = \"(a) 正态理论分位数\"\n)\nhardness_residual_plot <- bind_rows(\n  hardness_qq,\n  hardness_diagnostics |>\n    transmute(x = .fitted, y = .std.resid, panel = \"(b) 拟合硬度（HRC）\")\n) |>\n  mutate(panel = factor(\n    panel, levels = c(\"(a) 正态理论分位数\", \"(b) 拟合硬度（HRC）\")\n  ))\n# 正态分位数图的参考线通过样本的第一、第三四分位点。\nqq_quartiles <- quantile(hardness_diagnostics$.std.resid, c(0.25, 0.75))\nqq_slope <- diff(qq_quartiles) / diff(qnorm(c(0.25, 0.75)))\nqq_reference <- data.frame(\n  panel = \"(a) 正态理论分位数\", slope = unname(qq_slope),\n  intercept = unname(qq_quartiles[1] - qq_slope * qnorm(0.25))\n)\nprint(\n  ggplot(hardness_residual_plot, aes(x = x, y = y)) +\n    geom_abline(\n      data = qq_reference, aes(slope = slope, intercept = intercept),\n      color = book_ink, linewidth = 0.7\n    ) +\n    geom_hline(\n      data = data.frame(panel = \"(b) 拟合硬度（HRC）\", zero = 0),\n      aes(yintercept = zero), color = \"gray60\", linetype = 2\n    ) +\n    geom_point(color = book_blue) +\n    facet_wrap(~panel, scales = \"free_x\") +\n    theme_book() +\n    labs(x = NULL, y = \"标准化残差\")\n)\n\n# 表　温度时间模型的辅助诊断\nhardness_shapiro <- shapiro.test(hardness_diagnostics$.resid)\nhardness_levene <- car::leveneTest(\n  hardness ~ temp * time, data = hardness_analysis, center = median\n)\nhardness_checks <- bind_rows(\n  broom::tidy(hardness_shapiro) |>\n    transmute(检查 = \"残差正态性\", 统计量 = statistic, `p 值` = p.value),\n  broom::tidy(hardness_levene) |>\n    transmute(检查 = \"方差齐性（中位数莱文）\", 统计量 = statistic, `p 值` = p.value)\n)\nprint(as.data.frame(mutate(hardness_checks, `p 值` = format_p_value(`p 值`))), row.names = FALSE)\n\n# 表　有交互作用的双因素方差分析表\n\nhardness_tidy <- broom::tidy(aov_hardness)\nhardness_residual_ss <- hardness_tidy$sumsq[hardness_tidy$term == \"Residuals\"]\nhardness_results <- hardness_tidy |>\n  mutate(\n    方差来源 = dplyr::recode(\n      term,\n      temp = \"热处理温度\",\n      time = \"保温时间\",\n      `temp:time` = \"温度 × 时间\",\n      Residuals = \"误差\"\n    ),\n    `偏效应量` = ifelse(\n      term == \"Residuals\",\n      NA_real_,\n      sumsq / (sumsq + hardness_residual_ss)\n    )\n  ) |>\n  transmute(\n    方差来源,\n    自由度 = df,\n    平方和 = sumsq,\n    均方 = meansq,\n    `F 值` = ifelse(is.na(statistic), \"\", sprintf(\"%.2f\", statistic)),\n    `p 值` = ifelse(is.na(p.value), \"\", format_p_value(p.value)),\n    `偏效应量` = ifelse(is.na(`偏效应量`), \"\", sprintf(\"%.3f\", `偏效应量`))\n  )\n\nprint(as.data.frame(hardness_results), row.names = FALSE)\n\n# 4.3.4  交互作用的解释与简单效应分析 ----\nsimple_effects_two_level <- function(\n    data, response, stratifier, contrast_factor, model) {\n  factor_levels <- levels(data[[contrast_factor]])\n  stopifnot(length(factor_levels) == 2)\n  error_row <- broom::tidy(model) |> filter(term == \"Residuals\")\n  mse <- error_row$meansq\n  df_error <- error_row$df\n  # 先按设计单元汇总，再固定“第二水平减第一水平”的方向。\n  cells <- data |>\n    transmute(\n      stratum = .data[[stratifier]],\n      contrast = factor(.data[[contrast_factor]], levels = factor_levels),\n      value = .data[[response]]\n    ) |>\n    group_by(stratum, contrast) |>\n    summarise(mean_value = mean(value), cell_n = n(), .groups = \"drop\") |>\n    mutate(side = if_else(contrast == factor_levels[1], \"first\", \"second\")) |>\n    select(-contrast) |>\n    pivot_wider(names_from = side, values_from = c(mean_value, cell_n))\n  stopifnot(all(complete.cases(cells)), all(cells$cell_n_first > 0),\n            all(cells$cell_n_second > 0))\n  family_size <- nrow(cells)\n  # 三个分层对比组成同一个比较族；本章统一报告同时95%区间。\n  critical <- qt(1 - 0.05 / (2 * family_size), df = df_error)\n  cells |>\n    mutate(\n      estimate = mean_value_second - mean_value_first,\n      standard_error = sqrt(mse * (1 / cell_n_first + 1 / cell_n_second)),\n      t_value = estimate / standard_error,\n      adjusted_p = p.adjust(2 * pt(-abs(t_value), df = df_error), method = \"holm\")\n    ) |>\n    transmute(\n      分层水平 = stratum,\n      对比 = paste0(factor_levels[2], \" − \", factor_levels[1]),\n      均值差 = estimate, 标准误 = standard_error, `t 值` = t_value,\n      `同时 95% 区间下限` = estimate - critical * standard_error,\n      `同时 95% 区间上限` = estimate + critical * standard_error,\n      `霍尔姆调整后 p 值` = adjusted_p\n    )\n}\n\nhardness_simple_effects <- simple_effects_two_level(\n  data = hardness_analysis,\n  response = \"hardness\",\n  stratifier = \"temp\",\n  contrast_factor = \"time\",\n  model = aov_hardness\n) |>\n  mutate(`霍尔姆调整后 p 值` = format_p_value(`霍尔姆调整后 p 值`))\n\n# 表　各温度下延长保温时间的均值差及同时95%区间（HRC）\n\nprint(as.data.frame(transmute(hardness_simple_effects, 分层水平, 均值差, 区间下限 = `同时 95% 区间下限`,\n    区间上限 = `同时 95% 区间上限`, `霍尔姆 p 值` = `霍尔姆调整后 p 值`)),\n    row.names = FALSE)\n\n# 图　热处理温度与保温时间的交互图及单元均值 95% 置信区间\nhardness_mse <- hardness_tidy$meansq[hardness_tidy$term == \"Residuals\"]\nhardness_df_error <- hardness_tidy$df[hardness_tidy$term == \"Residuals\"]\n\nhardness_plot_data <- hardness_analysis |>\n  group_by(temp, time) |>\n  summarise(\n    mean_hard = mean(hardness),\n    cell_n = n(),\n    .groups = \"drop\"\n  ) |>\n  mutate(\n    standard_error = sqrt(hardness_mse / cell_n),\n    lower = mean_hard - qt(0.975, hardness_df_error) * standard_error,\n    upper = mean_hard + qt(0.975, hardness_df_error) * standard_error\n  )\n\nprint(\n  ggplot(hardness_plot_data, aes(x = temp, y = mean_hard, group = time, color = time)) +\n    geom_jitter(data = hardness_analysis, aes(y = hardness), position = position_jitter(width = 0.1, seed = 403), alpha = 0.4, color = \"gray60\") +\n    geom_line(aes(linetype = time), linewidth = 1.1) +\n    geom_point(aes(shape = time), size = 3) +\n    geom_errorbar(aes(ymin = lower, ymax = upper), width = 0.1) +\n    theme_book() +\n    scale_color_book() +\n    labs(\n      x = \"热处理温度\",\n      y = \"平均硬度（HRC）\",\n      color = \"保温时间\", shape = \"保温时间\", linetype = \"保温时间\"\n    ) +\n    theme(legend.position = \"bottom\")\n)"
   ],
   [
    699,
    895,
    "# 4.4  综合案例：螺栓抗拉强度的方差分析 ----\n# 先运行 4.3.4 的函数定义。看交互作用、误差自由度与各批次内的差异。\n\n# 4.4.1  案例背景与数据描述 ----\n# 表　螺栓抗拉强度原始数据\nbolt_wide <- data.frame(\n  材料批次 = rep(c(\"A1\", \"A2\", \"A3\"), each = 2),\n  热处理工艺 = rep(c(\"B1\", \"B2\"), times = 3),\n  试验1 = c(820, 835, 805, 825, 815, 850),\n  试验2 = c(815, 840, 800, 828, 812, 855),\n  试验3 = c(825, 838, 810, 822, 818, 848),\n  试验4 = c(818, 842, 798, 830, 810, 852),\n  试验5 = c(822, 837, 802, 827, 814, 849))\n\nprint(as.data.frame(bolt_wide), row.names = FALSE)\n\n# 表　转换后的长格式数据（前 10 行）\n\nbolt_data <- bolt_wide |>\n  pivot_longer(cols = starts_with(\"试验\"),\n               names_to = \"试验序号\",\n               values_to = \"抗拉强度\") |>\n  mutate(试验序号 = as.integer(gsub(\"试验\", \"\", 试验序号))) |>\n  arrange(材料批次, 热处理工艺, 试验序号) |>\n  mutate(材料批次 = as.factor(材料批次),\n         热处理工艺 = as.factor(热处理工艺))\n\n# 展示长格式数据的前 10 行（仅用于说明数据结构）\nprint(as.data.frame(setNames(as.data.frame(head(bolt_data, 10)), c(\"材料批次\", \"热处理工艺\",\n    \"试验序号\", \"抗拉强度(MPa)\"))), row.names = FALSE)\n\n# 表　各材料批次与热处理工艺的抗拉强度描述性统计\n\nbolt_desc_stats <- bolt_data |>\n  group_by(材料批次, 热处理工艺) |>\n  summarise(\n    样本量 = n(),\n    均值 = round(mean(抗拉强度), 2),\n    标准差 = round(sd(抗拉强度), 2),\n    最小值 = min(抗拉强度),\n    最大值 = max(抗拉强度),\n    .groups = \"drop\"\n  )\n\nprint(as.data.frame(setNames(as.data.frame(bolt_desc_stats), c(\"材料批次\", \"热处理工艺\",\n    \"样本量\", \"均值(MPa)\", \"标准差(MPa)\", \"最小值(MPa)\", \"最大值(MPa)\"))), row.names = FALSE)\n\n# 图　各因素组合下抗拉强度箱线图\n\nprint(\n  ggplot(bolt_data, aes(x = 材料批次, y = 抗拉强度, fill = 热处理工艺)) +\n    geom_boxplot(alpha = 0.88, linewidth = 0.65, outlier.shape = NA,\n                 position = position_dodge(width = 0.75)) +\n    geom_point(\n      position = position_jitterdodge(jitter.width = 0.12, dodge.width = 0.75, seed = 405),\n      shape = 21, alpha = 0.7, size = 2.5, color = book_ink\n    ) +\n    theme_book() +\n    scale_fill_book(values = c(B1 = book_fills[1], B2 = book_fills[2])) +\n    labs(x = \"材料批次\", y = \"抗拉强度（MPa）\", fill = \"热处理工艺\") +\n    theme(legend.position = \"bottom\")\n)\n\n# 4.4.2  模型建立与假定检验 ----\naov_bolt <- aov(\n  抗拉强度 ~ 材料批次 * 热处理工艺, data = bolt_data\n)\n\n# 表　抗拉强度双因素方差分析模型假定检查结果\n\nbolt_pre_aov <- aov_bolt\nbolt_shapiro <- shapiro.test(resid(bolt_pre_aov))\nbolt_data <- bolt_data |>\n  mutate(设计单元 = interaction(材料批次, 热处理工艺, drop = TRUE))\nbolt_bartlett <- bartlett.test(抗拉强度 ~ 设计单元, data = bolt_data)\nbolt_levene <- car::leveneTest(\n  抗拉强度 ~ 设计单元,\n  data = bolt_data,\n  center = median\n)\n\nbolt_assumptions <- data.frame(\n  检查 = c(\"残差正态性\", \"方差齐性（巴特利特）\", \"方差齐性（中位数莱文）\"),\n  统计量 = c(\n    unname(bolt_shapiro$statistic),\n    unname(bolt_bartlett$statistic),\n    unname(bolt_levene[1, \"F value\"])\n  ),\n  `p 值` = format_p_value(c(\n    bolt_shapiro$p.value,\n    bolt_bartlett$p.value,\n    bolt_levene[1, \"Pr(>F)\"]\n  )),\n  解释 = c(\n    \"是否发现明显偏离正态的证据\",\n    \"近似正态条件下是否发现方差差异证据\",\n    \"稳健离差构造是否发现方差差异证据\"\n  ),\n  check.names = FALSE\n)\n\nprint(as.data.frame(select(bolt_assumptions, -解释)), row.names = FALSE)\n\n# 图　螺栓含交互模型标准化残差的正态分位数图\nbolt_diagnostics <- data.frame(\n  standardized_residual = rstandard(bolt_pre_aov)\n)\n\nprint(\n  ggplot(bolt_diagnostics, aes(sample = standardized_residual)) +\n    stat_qq(color = book_blue, alpha = 0.75, size = 2.5) +\n    stat_qq_line(color = book_ink, linewidth = 0.9) +\n    theme_book() +\n    labs(x = \"正态理论分位数\", y = \"标准化残差\")\n)\n\n# 4.4.3  方差分析与结果解释 ----\n# 表　有交互作用的双因素方差分析表\n\nbolt_tidy <- broom::tidy(aov_bolt)\nbolt_residual_ss <- bolt_tidy$sumsq[bolt_tidy$term == \"Residuals\"]\nbolt_results <- bolt_tidy |>\n  mutate(\n    方差来源 = dplyr::recode(\n      term,\n      材料批次 = \"材料批次（边际主效应）\",\n      热处理工艺 = \"热处理工艺（边际主效应）\",\n      `材料批次:热处理工艺` = \"材料批次 × 热处理工艺\",\n      Residuals = \"误差\"\n    ),\n    `偏效应量` = ifelse(\n      term == \"Residuals\",\n      NA_real_,\n      sumsq / (sumsq + bolt_residual_ss)\n    )\n  ) |>\n  transmute(\n    方差来源,\n    自由度 = df,\n    平方和 = sumsq,\n    均方 = meansq,\n    `F 值` = ifelse(is.na(statistic), \"\", sprintf(\"%.2f\", statistic)),\n    `p 值` = ifelse(is.na(p.value), \"\", format_p_value(p.value)),\n    `偏效应量` = ifelse(is.na(`偏效应量`), \"\", sprintf(\"%.3f\", `偏效应量`))\n  )\n\nprint(as.data.frame(bolt_results), row.names = FALSE)\n\n# 图　材料批次与热处理工艺的交互图及单元均值 95% 置信区间\n\nbolt_mse <- bolt_tidy$meansq[bolt_tidy$term == \"Residuals\"]\nbolt_df_error <- bolt_tidy$df[bolt_tidy$term == \"Residuals\"]\n\nbolt_plot_data <- bolt_data |>\n  group_by(材料批次, 热处理工艺) |>\n  summarise(\n    均值抗拉强度 = mean(抗拉强度),\n    单元样本量 = n(),\n    .groups = \"drop\"\n  ) |>\n  mutate(\n    标准误 = sqrt(bolt_mse / 单元样本量),\n    下限 = 均值抗拉强度 - qt(0.975, bolt_df_error) * 标准误,\n    上限 = 均值抗拉强度 + qt(0.975, bolt_df_error) * 标准误\n  )\n\nprint(\n  ggplot(bolt_plot_data, aes(x = 材料批次, y = 均值抗拉强度, group = 热处理工艺, color = 热处理工艺)) +\n    geom_jitter(data = bolt_data, aes(y = 抗拉强度), position = position_jitter(width = 0.1, seed = 404), alpha = 0.5, color = \"gray60\") +\n    geom_line(aes(linetype = 热处理工艺), linewidth = 1.2) +\n    geom_point(aes(shape = 热处理工艺), size = 4) +\n    geom_errorbar(aes(ymin = 下限, ymax = 上限), width = 0.15) +\n    theme_book() +\n    scale_color_book(values = c(B1 = book_line, B2 = book_orange)) +\n    labs(x = \"材料批次\", y = \"平均抗拉强度（MPa）\", color = \"热处理工艺\", shape = \"热处理工艺\", linetype = \"热处理工艺\") +\n    theme(legend.position = \"bottom\")\n)\n\nbolt_simple_effects_numeric <- simple_effects_two_level(\n  data = bolt_data,\n  response = \"抗拉强度\",\n  stratifier = \"材料批次\",\n  contrast_factor = \"热处理工艺\",\n  model = aov_bolt\n)\nstopifnot(all(bolt_simple_effects_numeric$`同时 95% 区间下限` > 0))\n\nbolt_simple_effects <- bolt_simple_effects_numeric |>\n  mutate(`霍尔姆调整后 p 值` = format_p_value(`霍尔姆调整后 p 值`))\n\n# 表　各批次内 B2−B1 的均值差及同时95%区间（MPa）\n\nprint(as.data.frame(transmute(bolt_simple_effects, 分层水平, 均值差, 区间下限 = `同时 95% 区间下限`,\n    区间上限 = `同时 95% 区间上限`, `霍尔姆 p 值` = `霍尔姆调整后 p 值`)),\n    row.names = FALSE)\n\n# 4.4.4  分析结论与实际应用 ----"
   ]
  ]
 },
 {
  "id": "ch05",
  "title": "一元线性回归",
  "sections": [
   "一元线性回归模型及其参数估计",
   "回归模型的拟合优度与显著性检验",
   "残差分析与模型诊断",
   "一元线性回归的估计与预测",
   "综合案例：汽车重量与燃油效率的回归分析"
  ],
  "sec": 4,
  "name": "区分两类区间",
  "task": "给定车重 3 千磅，分别求平均响应的置信区间和一款新车的预测区间，并解释宽度差异。",
  "starter": "model <- lm(mpg ~ wt, data = mtcars)\ncar <- data.frame(wt = 3)\nprint(predict(model, car, interval = \"confidence\"))\n# TODO 改用 prediction 并比较区间宽度。",
  "packages": [
   "broom",
   "dplyr",
   "ggplot2",
   "showtext"
  ],
  "question": "同样重的汽车，为什么有两种区间？",
  "data": "R 自带 mtcars，wt 以千磅为单位",
  "setup": "# 运行准备 ----\nrequired_packages <- c(\"ggplot2\", \"broom\", \"dplyr\", \"showtext\")\nmissing_packages <- required_packages[\n  !vapply(required_packages, requireNamespace, logical(1), quietly = TRUE)\n]\nif (length(missing_packages) > 0) {\n  stop(\"请先安装本章缺少的包：\", paste(missing_packages, collapse = \", \"))\n}\nsource(\"setup.R\")\nlibrary(ggplot2)\nlibrary(broom)\nlibrary(dplyr)",
  "snippets": [
   [
    21,
    131,
    "# 5.1  一元线性回归模型及其参数估计 ----\n# 查看车重与燃油效率，拟合 lm_fit。\n\n# 5.1.1  回归分析的基本概念 ----\n# 预览 mtcars 数据集\nprint(head(mtcars))\n\n# 表　汽车重量与燃油效率（前6款车型）\npreview_data <- data.frame(\n  车型 = rownames(mtcars),\n  `重量（千磅）` = mtcars$wt,\n  `燃油效率（英里/美制加仑）` = mtcars$mpg,\n  check.names = FALSE\n)\nprint(as.data.frame(head(preview_data)), row.names = FALSE)\n\n# 图　汽车重量与燃油效率的原始散点图\nprint(\n  ggplot(mtcars, aes(x = wt, y = mpg)) +\n    geom_point(size = 3, alpha = 0.8, color = nature_colors[1]) +\n    theme_book() +\n    labs(\n      x = \"汽车重量（千磅）\",\n      y = \"燃油效率（英里/美制加仑）\"\n    )\n)\n\n# 5.1.2  一元线性回归模型 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 5.1.3  一元线性回归模型的基本假定 ----\n# 图　条件零均值与条件同方差下的总体回归函数示意图\ncondition_means <- data.frame(\n  x = 1:4,\n  mean_y = 10 + 2 * (1:4)\n)\n\ncondition_density <- do.call(\n  rbind,\n  lapply(seq_len(nrow(condition_means)), function(i) {\n    y_grid <- seq(\n      condition_means$mean_y[i] - 2.5,\n      condition_means$mean_y[i] + 2.5,\n      length.out = 100\n    )\n    half_width <- 0.28 * dnorm(\n      y_grid,\n      mean = condition_means$mean_y[i],\n      sd = 0.8\n    ) / dnorm(condition_means$mean_y[i], condition_means$mean_y[i], 0.8)\n\n    data.frame(\n      x_level = condition_means$x[i],\n      x_plot = c(condition_means$x[i] - half_width,\n                 rev(condition_means$x[i] + half_width)),\n      y_plot = c(y_grid, rev(y_grid)),\n      group = i\n    )\n  })\n)\n\nprint(\n  ggplot() +\n    geom_polygon(\n      data = condition_density,\n      aes(x = x_plot, y = y_plot, group = group),\n      fill = book_pale,\n      alpha = 0.85,\n      color = book_blue,\n      linewidth = 0.6\n    ) +\n    geom_line(\n      data = condition_means,\n      aes(x = x, y = mean_y),\n      color = book_ink,\n      linewidth = 1.1\n    ) +\n    geom_point(\n      data = condition_means,\n      aes(x = x, y = mean_y),\n      color = book_ink,\n      size = 2.8\n    ) +\n    theme_book() +\n    scale_x_continuous(breaks = condition_means$x) +\n    labs(\n      x = \"解释变量 x\",\n      y = \"响应变量 Y\"\n    )\n)\n\n# 5.1.4  回归参数的最小二乘估计 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 5.1.5  一元线性回归模型的 R 实现 ----\n# 基于 wt 拟合一元线性回归模型\nlm_fit <- lm(mpg ~ wt, data = mtcars, na.action = na.fail)\ncoef_results <- broom::tidy(lm_fit, conf.int = TRUE)\n\n# 表　一元线性回归系数估计与 95% 置信区间\nprint(as.data.frame({\n    data.frame(变量 = c(\"截距\", \"汽车重量 wt（千磅）\"), 估计值 = coef_results$estimate,\n        标准误 = coef_results$std.error, `t 统计量` = coef_results$statistic, `p 值` = format_p_value(coef_results$p.value),\n        置信下限 = coef_results$conf.low, 置信上限 = coef_results$conf.high, check.names = FALSE)\n}), row.names = FALSE)\n\nif (interactive()) {\n  plot(mpg ~ wt, data = mtcars, xlab = \"车重（千磅）\", ylab = \"燃油效率（mpg）\")\n  abline(lm_fit)\n}"
   ],
   [
    132,
    259,
    "# 5.2  回归模型的拟合优度与显著性检验 ----\n# 沿用 lm_fit，核对平方和、F 检验和斜率区间。\n\n# 5.2.1  离差平方和的分解 ----\n# 图　一元线性回归的离差分解示意图\nx_i <- 4\ny_bar <- 10\ny_fitted <- 14\ny_observed <- 17.5\n\nregression_line <- data.frame(\n  x = seq(1, 5, length.out = 100)\n)\nregression_line$y <- 6 + 2 * regression_line$x\n\ndeviation_segments <- data.frame(\n  component = factor(\n    c(\"拟合离差\", \"残差\"),\n    levels = c(\"拟合离差\", \"残差\")\n  ),\n  x = c(x_i, x_i),\n  xend = c(x_i, x_i),\n  y = c(y_bar, y_fitted),\n  yend = c(y_fitted, y_observed)\n)\n\nprint(\n  ggplot() +\n    geom_hline(\n      yintercept = y_bar,\n      linetype = \"dashed\",\n      color = \"grey45\"\n    ) +\n    geom_line(\n      data = regression_line,\n      aes(x = x, y = y),\n      color = book_ink,\n      linewidth = 1\n    ) +\n    geom_segment(\n      data = deviation_segments,\n      aes(x = x, xend = xend, y = y, yend = yend, color = component, linetype = component),\n      linewidth = 2.2,\n      arrow = grid::arrow(length = grid::unit(0.16, \"cm\"), ends = \"both\")\n    ) +\n    geom_point(\n      aes(x = x_i, y = y_observed),\n      color = book_line,\n      size = 3.2\n    ) +\n    annotate(\"text\", x = x_i - 0.08, y = y_observed + 0.35,\n             label = \"观测值\", hjust = 1, size = book_text_mm(), family = book_plot_family) +\n    annotate(\"text\", x = x_i - 0.08, y = y_fitted - 0.35,\n             label = \"拟合值\", hjust = 1, size = book_text_mm(), family = book_plot_family) +\n    annotate(\"text\", x = 1.05, y = y_bar + 0.3,\n             label = \"响应变量样本均值\", hjust = 0, size = book_text_mm(), family = book_plot_family) +\n    theme_book() +\n    scale_linetype_manual(name = \"离差分量\", values = c(\"拟合离差\" = \"solid\", \"残差\" = \"42\")) +\n    scale_color_manual(\n      name = \"离差分量\",\n      values = c(\"拟合离差\" = nature_colors[1], \"残差\" = nature_colors[2])\n    ) +\n    coord_cartesian(xlim = c(1, 5.2), ylim = c(8.5, 19)) +\n    labs(\n      x = \"解释变量 x\",\n      y = \"响应变量 Y\"\n    )\n)\n\n# 5.2.2  决定系数与拟合优度 ----\n# 整理模型整体拟合指标\nmodel_fit <- broom::glance(lm_fit)\n\ntss <- sum((mtcars$mpg - mean(mtcars$mpg))^2)\nrss <- sum(residuals(lm_fit)^2)\ness <- sum((fitted(lm_fit) - mean(mtcars$mpg))^2)\nstopifnot(isTRUE(all.equal(tss, ess + rss, tolerance = 1e-10)))\n\n# 表　一元线性回归模型的拟合优度\nprint(as.data.frame(data.frame(指标 = c(\"$R^2$\", \"调整 $R^2$\", \"残差标准误\"), 数值 = c(round(model_fit$r.squared,\n    4), round(model_fit$adj.r.squared, 4), round(model_fit$sigma, 4)))), row.names = FALSE)\n\n# 5.2.3  回归方程的显著性检验 ----\nalpha <- 0.05\nf_test_results <- data.frame(\n  指标 = c(\"F 统计量\", \"分子自由度\", \"分母自由度\", \"p 值\", \"显著性判断\"),\n  数值 = c(\n    round(model_fit$statistic, 4),\n    model_fit$df,\n    model_fit$df.residual,\n    format_p_value(model_fit$p.value),\n    ifelse(model_fit$p.value < alpha,\n           \"拒绝原假设\",\n           \"没有足够证据拒绝原假设\")\n  )\n)\n\n# 表　$F$ 检验结果\nprint(as.data.frame(setNames(as.data.frame(f_test_results), c(\"指标\", \"数值\"))), row.names = FALSE)\n\n# 5.2.4  回归系数的显著性检验与区间估计 ----\nt_test_results <- data.frame(\n  变量 = c(\"截距\", \"汽车重量 wt\"),\n  系数估计 = coef_results$estimate,\n  标准误 = coef_results$std.error,\n  `t 统计量` = coef_results$statistic,\n  `p 值` = format_p_value(coef_results$p.value),\n  check.names = FALSE\n)\n\nslope_row <- coef_results$term == \"wt\"\nstopifnot(\n  isTRUE(all.equal(\n    unname(model_fit$statistic),\n    unname(coef_results$statistic[slope_row]^2),\n    tolerance = 1e-10\n  )),\n  isTRUE(all.equal(\n    unname(model_fit$p.value),\n    unname(coef_results$p.value[slope_row]),\n    tolerance = 1e-10\n  ))\n)\n\n# 表　$t$ 检验结果\nprint(as.data.frame(setNames(as.data.frame(t_test_results), c(\"变量\", \"系数估计\", \"标准误\",\n    \"t 统计量\", \"p 值\"))), row.names = FALSE)"
   ],
   [
    260,
    472,
    "# 5.3  残差分析与模型诊断 ----\n# 沿用 lm_fit，检查残差、杠杆值和影响度。\n\n# 5.3.1  拟合值与残差的基本性质 ----\n# 整理拟合值与残差\naugmented_fit <- broom::augment(lm_fit, data = mtcars)\nresult_df <- data.frame(\n  weight_klb = augmented_fit$wt,\n  mpg_observed = augmented_fit$mpg,\n  mpg_fitted = augmented_fit$.fitted,\n  residual = augmented_fit$.resid\n)\n\nstopifnot(\n  abs(sum(result_df$residual)) < 1e-10,\n  abs(sum(result_df$weight_klb * result_df$residual)) < 1e-10,\n  abs(sum(result_df$mpg_fitted * result_df$residual)) < 1e-10,\n  abs(mean(result_df$mpg_fitted) - mean(result_df$mpg_observed)) < 1e-10\n)\n\n# 表　拟合值与残差（前 6 行）\nprint(as.data.frame(setNames(as.data.frame(head(result_df)), c(\"汽车重量（千磅）\",\n    \"燃油效率观测值\", \"燃油效率拟合值\", \"残差\"))), row.names = FALSE)\n\n# 图　燃油效率拟合值与观测值\nprint(\n  ggplot(result_df, aes(x = mpg_observed, y = mpg_fitted)) +\n   geom_point(size = 3, alpha = 0.8, color = book_blue) +\n   # 绘制参考线 $y=x$\n   geom_abline(\n   intercept = 0,  # 截距=0\n   slope = 1,       # 斜率=1，即y=x\n   linetype = \"dashed\",  # 线型（虚线）\n   linewidth = 1.1,\n   alpha = 0.6,\n   color = book_ink) +\n   theme_book() +\n   labs(\n   x = \"燃油效率观测值（英里/美制加仑）\",\n   y = \"燃油效率拟合值（英里/美制加仑）\"\n   )\n)\n\n# 5.3.2  残差图与模型假定的检验 ----\n# 图　四种典型的残差图\n\n# 构造四组教学模拟数据\nset.seed(503)\n\nsr_demo_n <- 100\nsr_demo_x <- seq(1, 10, length.out = sr_demo_n)\n\n# （a）线性关系且误差方差相同\nsr_demo_y1 <- 5 + 2 * sr_demo_x +\n  rnorm(sr_demo_n, mean = 0, sd = 0.75)\n\n# （b）真实均值关系具有一定的非线性\nsr_demo_y2 <- 5 + 2 * sr_demo_x +\n  0.20 * (sr_demo_x - 5.5)^2 +\n  rnorm(sr_demo_n, mean = 0, sd = 0.45)\n\n# （c）误差方差随解释变量的增大而增大\nsr_demo_y3 <- 5 + 2 * sr_demo_x +\n  rnorm(sr_demo_n, mean = 0, sd = 0.16 * sr_demo_x)\n\n# （d）存在一个明显偏离其他观测的点\nsr_demo_y4 <- 5 + 2 * sr_demo_x +\n  rnorm(sr_demo_n, mean = 0, sd = 0.55)\nsr_demo_y4[65] <- 5 + 2 * sr_demo_x[65] + 4.5\n\n# 分别拟合一元线性回归模型并提取残差\nsr_demo_resid <- data.frame(\n  x = rep(sr_demo_x, 4),\n  residual = c(\n    residuals(lm(sr_demo_y1 ~ sr_demo_x)),\n    residuals(lm(sr_demo_y2 ~ sr_demo_x)),\n    residuals(lm(sr_demo_y3 ~ sr_demo_x)),\n    residuals(lm(sr_demo_y4 ~ sr_demo_x))\n  ),\n  pattern = factor(\n    rep(\n      c(\n        \"（a）随机散布\",\n        \"（b）曲线形态\",\n        \"（c）漏斗形态\",\n        \"（d）存在孤立观测点\"\n      ),\n      each = sr_demo_n\n    ),\n    levels = c(\n      \"（a）随机散布\",\n      \"（b）曲线形态\",\n      \"（c）漏斗形态\",\n      \"（d）存在孤立观测点\"\n    )\n  )\n)\n\n# 绘制四种典型残差图\nprint(\n  ggplot(sr_demo_resid, aes(x = x, y = residual)) +\n    geom_hline(\n      yintercept = 0,\n      linetype = \"dashed\",\n      linewidth = 0.6,\n      color = \"grey35\"\n    ) +\n    geom_point(\n      size = 1.7,\n      alpha = 0.9,\n      color = nature_colors[1]\n    ) +\n    facet_wrap(\n      ~ pattern,\n      ncol = 2,\n      scales = \"fixed\",\n      strip.position = \"bottom\"\n    ) +\n    scale_x_continuous(\n      breaks = c(2, 4, 6, 8, 10)\n    ) +\n    theme_book() +\n    theme(\n      strip.background = element_blank(),\n      strip.placement = \"outside\",\n      panel.spacing = grid::unit(1.2, \"lines\"),\n      panel.grid.minor = element_blank(),\n      panel.grid.major = element_blank(),\n      panel.border = element_rect(\n        color = \"grey45\",\n        fill = NA,\n        linewidth = 0.5\n      )\n    ) +\n    labs(\n      x = \"解释变量 x\",\n      y = \"残差\"\n    )\n)\n\n# 图　残差与汽车重量散点图\nprint(\n  ggplot(result_df, aes(x = weight_klb, y = residual)) +\n   geom_point(size = 3, alpha = 0.8, color = book_blue)+\n   # 绘制参考线 $y=0$\n   geom_abline(\n   intercept = 0,  # 截距=0\n   slope = 0,       # 斜率=0，即y=0\n   linetype = \"dashed\",  # 线型（虚线）\n   linewidth = 1.1,\n   alpha = 0.6,\n   color = book_ink) +\n   geom_smooth(\n     method = \"loess\",\n     formula = y ~ x,\n     se = FALSE,\n     linewidth = 0.9,\n     color = book_line\n   ) +\n   theme_book() +\n   labs(\n   x = \"汽车重量（千磅）\",\n   y = \"残差（英里/美制加仑）\"\n   )\n)\n\n# 图　一元线性回归残差的正态分位数图\nprint(\n  ggplot(result_df, aes(sample = residual)) +\n    geom_qq(size = 3, alpha = 0.8, color = book_blue) +  # 绘制QQ点\n    geom_qq_line(\n    linetype = \"dashed\",  # 线型（虚线）\n    linewidth = 1.1,\n    alpha = 0.6,\n    color = book_ink) +  # 添加参考线\n    theme_book() +\n    labs(\n      x = \"理论正态分布分位数\",\n      y = \"残差分位数\"\n    )\n)\n\n# 5.3.3  异常点、高杠杆点与强影响点 ----\ninfluence_df <- data.frame(\n  车型 = rownames(mtcars),\n  汽车重量 = mtcars$wt,\n  燃油效率 = mtcars$mpg,\n  标准化残差 = rstandard(lm_fit),\n  杠杆值 = hatvalues(lm_fit),\n  Cook距离 = cooks.distance(lm_fit),\n  check.names = FALSE\n)\n\ncook_cutoff <- 4 / nrow(influence_df)\ninfluence_top <- head(\n  influence_df[order(influence_df$Cook距离, decreasing = TRUE), ],\n  3\n)\ninfluence_flagged <- influence_df[influence_df$Cook距离 > cook_cutoff, ]\ninfluence_flagged <- influence_flagged[\n  order(influence_flagged$Cook距离, decreasing = TRUE),\n]\n\nstopifnot(\n  all(influence_df$Cook距离 >= 0),\n  identical(nrow(influence_df), nrow(mtcars))\n)\n\n# 表　库克距离最大的3个观测\nprint(as.data.frame(setNames(as.data.frame(influence_top), c(\"车型\", \"汽车重量（千磅）\",\n    \"燃油效率（英里/美制加仑）\", \"标准化残差\", \"杠杆值\", \"库克距离\"))),\n    row.names = FALSE)"
   ],
   [
    473,
    569,
    "# 5.4  一元线性回归的估计与预测 ----\n# 给定车重后对照平均响应区间与个体区间，独立练习见 practice.R。\n\n# 5.4.1  平均响应的点估计与置信区间 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 5.4.2  个体响应的点预测与预测区间 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 5.4.3  回归预测的 R 实现与结果分析 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 1. 定义新数据：变量名需要与模型中的解释变量一致\nnewdata_single <- data.frame(wt = 3)\n\n# 2. 点预测\npoint_pred <- predict(lm_fit, newdata = newdata_single)\n\n# 3. 均值置信区间\nci_pred <- predict(\n  lm_fit, newdata = newdata_single,\n  interval = \"confidence\", level = 0.95\n)\n\n# 4. 个体预测区间\npi_pred <- predict(\n  lm_fit, newdata = newdata_single,\n  interval = \"prediction\", level = 0.95\n)\n\n# 5. 整合为同一个表格\npred_combined <- data.frame(\n  估计类型 = c(\"点预测\", \"均值置信区间\", \"个体预测区间\"),\n  估计值 = sprintf(\"%.2f\", c(point_pred, ci_pred[, \"fit\"], pi_pred[, \"fit\"])),\n  下限 = c(\"-\", sprintf(\"%.2f\", ci_pred[, \"lwr\"]), sprintf(\"%.2f\", pi_pred[, \"lwr\"])),\n  上限 = c(\"-\", sprintf(\"%.2f\", ci_pred[, \"upr\"]), sprintf(\"%.2f\", pi_pred[, \"upr\"])),\n  row.names = NULL\n)\n\nstopifnot(\n  newdata_single$wt >= min(mtcars$wt),\n  newdata_single$wt <= max(mtcars$wt),\n  (pi_pred[, \"upr\"] - pi_pred[, \"lwr\"]) >\n    (ci_pred[, \"upr\"] - ci_pred[, \"lwr\"])\n)\n\n# 表　车重为 3 千磅时的点预测与区间估计\nprint(as.data.frame(pred_combined), row.names = FALSE)\n\n# 图　均值响应置信区间与个体预测区间对比\nnewdata_grid <- data.frame(\n  wt = seq(min(mtcars$wt), max(mtcars$wt), length.out = 100)\n)\n\nci_grid <- as.data.frame(\n  predict(lm_fit, newdata = newdata_grid, interval = \"confidence\", level = 0.95)\n)\npi_grid <- as.data.frame(\n  predict(lm_fit, newdata = newdata_grid, interval = \"prediction\", level = 0.95)\n)\n\ninterval_df <- cbind(\n  newdata_grid,\n  fit = ci_grid$fit,\n  ci_lwr = ci_grid$lwr,\n  ci_upr = ci_grid$upr,\n  pi_lwr = pi_grid$lwr,\n  pi_upr = pi_grid$upr\n)\n\nstopifnot(all(\n  (interval_df$pi_upr - interval_df$pi_lwr) >\n    (interval_df$ci_upr - interval_df$ci_lwr)\n))\n\nprint(\n  ggplot(interval_df, aes(x = wt, y = fit)) +\n    geom_ribbon(aes(ymin = pi_lwr, ymax = pi_upr, fill = \"个体预测区间\"),\n                alpha = 0.85) +\n    geom_ribbon(aes(ymin = ci_lwr, ymax = ci_upr, fill = \"均值置信区间\"),\n                alpha = 0.55) +\n    geom_point(data = mtcars, aes(x = wt, y = mpg),\n               inherit.aes = FALSE,\n               color = book_ink, alpha = 0.75, size = 2.8) +\n    geom_line(color = book_ink, linewidth = 1.1) +\n    theme_book() +\n    scale_fill_manual(\n      name = \"区间类型\",\n      values = c(\"均值置信区间\" = book_blue,\n                 \"个体预测区间\" = book_pale)\n    ) +\n    labs(\n      x = \"汽车重量（千磅）\",\n      y = \"燃油效率（英里/美制加仑）\"\n    )\n)"
   ],
   [
    570,
    641,
    "# 5.5  综合案例：汽车重量与燃油效率的回归分析 ----\n# 先完成 5.1–5.3，比较敏感性分析和留一预测误差。\n\n# 5.5.1  研究问题与模型评价 ----\nmean_fit <- lm(mpg ~ 1, data = mtcars, na.action = na.fail)\nmodel_comparison <- anova(mean_fit, lm_fit)\ndecomposition_df <- data.frame(\n  波动来源 = c(\"重量线性项\", \"残余\", \"总计\"),\n  平方和 = c(ess, rss, tss),\n  自由度 = c(1, df.residual(lm_fit), nobs(lm_fit) - 1),\n  check.names = FALSE\n)\nstopifnot(isTRUE(all.equal(unname(model_comparison$F[2]),\n                          unname(model_fit$statistic), tolerance = 1e-10)))\n\n# 表　共同均值模型与重量回归模型的波动分解\nprint(as.data.frame(decomposition_df), row.names = FALSE)\n\n# 5.5.2  强影响点的敏感性分析 ----\nflagged_index <- which(cooks.distance(lm_fit) > cook_cutoff)\nsensitivity_models <- c(\n  list(lm_fit),\n  lapply(flagged_index, function(i) {\n    lm(mpg ~ wt, data = mtcars[-i, ], na.action = na.fail)\n  })\n)\n\nsensitivity_names <- c(\n  \"保留全部观测\",\n  paste0(\"暂排 \", rownames(mtcars)[flagged_index])\n)\nsensitivity_df <- bind_rows(lapply(seq_along(sensitivity_models), function(i) {\n  fit <- sensitivity_models[[i]]\n  slope <- broom::tidy(fit, conf.int = TRUE) |>\n    filter(term == \"wt\")\n  data.frame(\n    分析 = sensitivity_names[i], 样本量 = nobs(fit),\n    斜率 = slope$estimate, 下限 = slope$conf.low, 上限 = slope$conf.high,\n    check.names = FALSE\n  )\n}))\n\n# 表　逐一暂排高影响车型后的斜率比较\nprint(as.data.frame(setNames(as.data.frame(sensitivity_df), c(\"分析\", \"样本量\", \"斜率\",\n    \"95%下限\", \"95%上限\"))), row.names = FALSE)\n\n# 5.5.3  模型预测能力的评价 ----\nloo_predictions <- vapply(seq_len(nrow(mtcars)), function(i) {\n  loo_fit <- lm(mpg ~ wt, data = mtcars[-i, ], na.action = na.fail)\n  unname(predict(loo_fit, newdata = mtcars[i, , drop = FALSE]))\n}, numeric(1))\nprediction_check <- data.frame(\n  误差对象 = c(\"本样本拟合\", \"留一预测\"),\n  RMSE = c(\n    sqrt(mean(residuals(lm_fit)^2)),\n    sqrt(mean((mtcars$mpg - loo_predictions)^2))\n  ),\n  check.names = FALSE\n)\n\n# 留一预测误差还可用残差和杠杆值核对，不重复拟合32次。\nstopifnot(isTRUE(all.equal(\n  mtcars$mpg - loo_predictions,\n  unname(residuals(lm_fit) / (1 - hatvalues(lm_fit))),\n  tolerance = 1e-9\n)))\n\n# 表　样本拟合误差与留一预测误差\nprint(as.data.frame(setNames(as.data.frame(prediction_check), c(\"误差对象\", \"均方根误差（英里/美制加仑）\"))),\n    row.names = FALSE)\n\n# 5.5.4  分析结论与实际应用 ----"
   ]
  ]
 },
 {
  "id": "ch06",
  "title": "多元线性回归",
  "sections": [
   "多元线性回归概述",
   "多元线性回归模型及其参数估计",
   "多元线性回归模型的检验与诊断",
   "变量变换与模型选择",
   "多重共线性的诊断与处理",
   "岭回归、主成分回归与偏最小二乘回归",
   "综合案例：混凝土抗压强度的多元线性回归分析"
  ],
  "sec": 2,
  "name": "解释偏回归系数",
  "task": "先用房间数单独解释房价，再加入房龄与工业用地占比。比较两次估计，说明哪些条件保持不变。",
  "starter": "# 先读取随包的 Boston 分析表，再拟合含三个解释变量的模型。\nboston_data <- read.csv(\"data/boston-analysis.csv\")\nsimple_lm <- lm(medv ~ rm + age + indus, data = boston_data)\none <- lm(medv ~ rm, data = boston_data)\nprint(coef(one))\n# TODO 提取 simple_lm 中 rm 的系数并解释差异。",
  "packages": [
   "MASS",
   "broom",
   "car",
   "dplyr",
   "ggplot2",
   "glmnet",
   "pls",
   "purrr",
   "readxl",
   "showtext",
   "tidyr"
  ],
  "question": "加入房龄后，房间数的系数为什么改变？",
  "data": "MASS::Boston、data/variable-dictionary.csv 与 data/Concrete_Data.xls",
  "setup": "# 运行准备 ----\nrequired_packages <- c(\"MASS\", \"car\", \"glmnet\", \"readxl\", \"pls\", \"dplyr\", \"tidyr\", \"purrr\", \"ggplot2\", \"broom\", \"showtext\")\nmissing_packages <- required_packages[\n  !vapply(required_packages, requireNamespace, logical(1), quietly = TRUE)\n]\nif (length(missing_packages)) stop(\"请先安装缺少的包：\", paste(missing_packages, collapse = \", \"))\nsource(\"setup.R\")\ninvisible(lapply(required_packages, library, character.only = TRUE))\ndisplay_mr_terms <- function(x) {\n  labels <- c(\"(Intercept)\" = \"截距\", cement = \"水泥\", blast_furnace_slag = \"矿渣\",\n              fly_ash = \"粉煤灰\", water = \"水\", superplasticizer = \"减水剂\",\n              coarse_aggregate = \"粗骨料\", fine_aggregate = \"细骨料\", age = \"龄期\",\n              cement_sq = \"水泥二次项\", water_sq = \"用水量二次项\", log_age = \"龄期对数\",\n              compressive_strength = \"抗压强度\")\n  if (\"变量\" %in% names(x)) x$变量 <- dplyr::recode(x$变量, !!!labels)\n  x\n}\n\n# 图　多元线性回归的学习与判断路径\n# 章首插图见教材。",
  "snippets": [
   [
    29,
    52,
    "# 6.1  多元线性回归概述 ----\n# 读取变量字典和 Boston 数据，核对单位。\n\n# 6.1.1  从一元线性回归到多元线性回归 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 6.1.2  多元线性回归的研究问题 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 6.1.3  案例背景与数据的初步分析 ----\ndictionary <- read.csv(\"data/variable-dictionary.csv\",\n                       fileEncoding = \"UTF-8-BOM\", check.names = FALSE)\nboston_dictionary <- dictionary[dictionary$数据 == \"boston\", -1]\nprint(as.data.frame(boston_dictionary), row.names = FALSE)\nboston_data <- MASS::Boston |>\n  dplyr::select(crim:ptratio, lstat, medv)\n\n# 表　Boston 房价分析数据（部分变量，前 6 行）\nprint(as.data.frame(head(dplyr::select(boston_data, crim, nox, rm, dis, tax, lstat, medv),\n    6)), row.names = FALSE)\n\nboston_main <- dplyr::select(boston_data, rm, age, indus, medv)\nprint(round(cor(boston_main), 3))"
   ],
   [
    53,
    139,
    "# 6.2  多元线性回归模型及其参数估计 ----\n# 沿用 boston_data，比较单变量、三变量和完整模型的系数。\n\n# 6.2.1  多元线性回归模型的一般形式 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 6.2.2  多元线性回归模型的基本假定 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 6.2.3  多元线性回归模型的参数估计 ----\n# 图　最小二乘法沿响应变量方向衡量残差\n\nols_demo <- data.frame(\n  x = c(1.0, 1.7, 2.4, 3.2, 4.0, 4.8),\n  y = c(2.0, 2.4, 4.1, 4.0, 5.8, 5.4)\n)\nols_demo_fit <- lm(y ~ x, data = ols_demo)\nols_demo <- broom::augment(ols_demo_fit, data = ols_demo)\n\nprint(\n  ggplot(ols_demo, aes(x = x, y = y)) +\n    geom_segment(\n      aes(xend = x, yend = .fitted),\n      color = book_ink,\n      linewidth = 1\n    ) +\n    geom_abline(\n      intercept = coef(ols_demo_fit)[1],\n      slope = coef(ols_demo_fit)[2],\n      color = book_blue,\n      linewidth = 1.1\n    ) +\n    geom_point(color = book_line, size = 3) +\n    theme_book() +\n    labs(x = \"解释变量方向\", y = \"响应变量方向\")\n)\n\n# 6.2.4  多元线性回归模型的 R 语言实现 ----\n# 基于 rm、age 和 indus 拟合多元线性回归模型\nsimple_lm <- lm(medv ~ rm + age + indus, data = boston_data)\nsimple_coef_table <- broom::tidy(simple_lm, conf.int = TRUE) |>\n  dplyr::transmute(\n    变量 = term,\n    估计值 = estimate,\n    标准误 = std.error,\n    `t 值` = statistic,\n    `p 值` = format_p_value(p.value),\n    `95%下限` = conf.low,\n    `95%上限` = conf.high\n  )\n\n# 表　三变量模型的回归系数估计\nprint(as.data.frame(simple_coef_table), row.names = FALSE)\n\n# 使用分析数据中的全部候选解释变量拟合模型\nboston_base <- boston_data |>\n  dplyr::select(-dplyr::any_of(\"medv_bc\"))\n\nfull_lm <- lm(medv ~ ., data = boston_base)\n\nfull_coef_table <- broom::tidy(full_lm, conf.int = TRUE) |>\n  dplyr::transmute(\n    变量 = term,\n    估计值 = estimate,\n    标准误 = std.error,\n    `t 值` = statistic,\n    `p 值` = format_p_value(p.value),\n    `95%下限` = conf.low,\n    `95%上限` = conf.high\n  )\n\n# 表　Boston 房价完整候选模型的系数估计\nprint(as.data.frame(full_coef_table), row.names = FALSE)\n\n# 6.2.5  偏回归系数的进一步解释 ----\nmarginal_rm_lm <- lm(medv ~ rm, data = boston_base)\n# 从响应和房间数中分别扣除其余变量的线性预测部分\nother_predictors <- setdiff(names(boston_base), c(\"medv\", \"rm\"))\nresponse_residual <- residuals(\n  lm(reformulate(other_predictors, \"medv\"), data = boston_base)\n)\nroom_residual <- residuals(\n  lm(reformulate(other_predictors, \"rm\"), data = boston_base)\n)\npartial_rm_slope <- sum(room_residual * response_residual) / sum(room_residual^2)\nstopifnot(isTRUE(all.equal(unname(coef(full_lm)[\"rm\"]), partial_rm_slope)))"
   ],
   [
    140,
    246,
    "# 6.3  多元线性回归模型的检验与诊断 ----\n# 使用 full_lm，检查模型整体、单项检验和残差图。\n\n# 6.3.1  回归模型的拟合优度 ----\nprint(c(单变量 = unname(coef(marginal_rm_lm)[\"rm\"]), 偏回归 = partial_rm_slope))\n# 整理模型整体拟合指标\nmodel_fit <- broom::glance(full_lm)\n\n# 提取 R 平方与调整 R 平方\nr_squared <- model_fit$r.squared\nadj_r_squared <- model_fit$adj.r.squared\n\n# 用实际拟合值核对平方和分解\ntss <- sum((boston_base$medv - mean(boston_base$medv))^2)\ness <- sum((fitted(full_lm) - mean(boston_base$medv))^2)\nrss <- sum(residuals(full_lm)^2)\nstopifnot(isTRUE(all.equal(tss, ess + rss, tolerance = 1e-10)))\n\n# 表　完整候选模型的样本内拟合指标\n\nprint(as.data.frame(data.frame(指标 = c(\"决定系数\", \"调整决定系数\"), 数值 = c(round(model_fit$r.squared,\n    4), round(model_fit$adj.r.squared, 4)))), row.names = FALSE)\n\n# 6.3.2  回归方程的显著性检验 ----\n# 整理模型整体检验结果\nmodel_fit <- broom::glance(full_lm)\n\n# 提取 F 统计量、自由度和 p 值\nf_value <- model_fit$statistic\ndf1 <- model_fit$df\ndf2 <- model_fit$df.residual\np_value <- model_fit$p.value\n\n# 汇总 F 检验结果\nf_test_results <- data.frame(\n  指标 = c(\"F 统计量\", \"分子自由度\", \"分母自由度\", \"p 值\", \"结论（水平0.05）\"),\n  数值 = c(\n    sprintf(\"%.2f\", f_value),\n    df1,\n    df2,\n    format_p_value(p_value),\n    ifelse(p_value < 0.05, \"拒绝原假设\", \"没有足够证据拒绝原假设\")\n  )\n)\n\n# 表　完整候选模型的整体 F 检验\nprint(as.data.frame(setNames(as.data.frame(f_test_results), c(\"指标\", \"数值\"))), row.names = FALSE)\n\n# 6.3.3  回归系数的显著性检验 ----\n# 整理各变量的系数估计、标准误、t 值和 p 值\nt_test_results <- broom::tidy(full_lm, conf.int = TRUE) |>\n  transmute(\n    变量 = term,\n    估计值 = estimate,\n    标准误 = std.error,\n    `t 值` = statistic,\n    `p 值` = format_p_value(p.value),\n    `95%下限` = conf.low,\n    `95%上限` = conf.high\n  )\n\n# 表　完整候选模型中三个变量的系数检验示例\nprint(as.data.frame(dplyr::filter(t_test_results, 变量 %in% c(\"rm\", \"age\", \"lstat\"))), row.names = FALSE)\n\n# 6.3.4  回归模型的诊断 ----\n# 图　完整候选模型的残差–拟合值图\n\ndiagnostic_data <- data.frame(\n  fitted = fitted(full_lm),\n  residual = residuals(full_lm)\n)\n\nprint(\n  ggplot(diagnostic_data, aes(x = fitted, y = residual)) +\n    geom_point(color = book_blue, alpha = 0.8, size = 2.8) +\n    geom_smooth(\n      method = \"loess\", formula = y ~ x, se = FALSE,\n      color = book_ink, linewidth = 1\n    ) +\n    geom_hline(yintercept = 0, linetype = \"dashed\", color = \"grey40\") +\n    theme_book() +\n    labs(x = \"拟合值（千美元）\", y = \"残差（千美元）\")\n)\n\n# 图　完整候选模型的尺度–位置图\n\nscale_data <- data.frame(\n  fitted = fitted(full_lm),\n  sqrt_abs_std_residual = sqrt(abs(rstandard(full_lm)))\n)\n\nprint(\n  ggplot(scale_data, aes(x = fitted, y = sqrt_abs_std_residual)) +\n    geom_point(color = book_blue, alpha = 0.8, size = 2.8) +\n    geom_smooth(\n      method = \"loess\", formula = y ~ x, se = FALSE,\n      color = book_ink, linewidth = 1\n    ) +\n    theme_book() +\n    labs(x = \"拟合值（千美元）\", y = expression(sqrt(\"|标准化残差|\")))\n)\n\nif (interactive()) {\n  qqnorm(rstandard(full_lm), main = \"\", xlab = \"理论分位数\", ylab = \"标准化残差\")\n  qqline(rstandard(full_lm))\n}"
   ],
   [
    247,
    390,
    "# 6.4  变量变换与模型选择 ----\n# 使用 full_lm 与 boston_base，对照响应变换与逐步选择。\n\n# 6.4.1  变量变换 ----\n# 通过轮廓似然搜索响应变换参数\nboxcox_profile <- MASS::boxcox(\n  full_lm,\n  lambda = seq(-2, 2, by = 0.01),\n  plotit = FALSE\n)\nlambda <- boxcox_profile$x[which.max(boxcox_profile$y)]\nlikelihood_cutoff <- max(boxcox_profile$y) - stats::qchisq(0.95, df = 1) / 2\nlambda_interval <- range(boxcox_profile$x[boxcox_profile$y >= likelihood_cutoff])\n\n# 只在独立的数据副本中创建变换后的响应变量\nboxcox_data <- boston_base\nif (abs(lambda) < 1e-10) {\n  boxcox_data$medv_bc <- log(boxcox_data$medv)\n} else {\n  boxcox_data$medv_bc <- (boxcox_data$medv^lambda - 1) / lambda\n}\nboxcox_lm <- lm(medv_bc ~ . - medv, data = boxcox_data)\n\n# 表　Box–Cox 参数的轮廓似然结果\n\nlambda_df <- data.frame(\n  指标 = c(\"轮廓似然峰值 λ\", \"95% 轮廓似然区间下限\", \"95% 轮廓似然区间上限\"),\n  数值 = c(lambda, lambda_interval[1], lambda_interval[2])\n)\nprint(as.data.frame(lambda_df), row.names = FALSE)\n\n# 图　Box–Cox 参数的轮廓对数似然\n\nboxcox_profile_data <- data.frame(\n  lambda = boxcox_profile$x,\n  log_likelihood = boxcox_profile$y\n)\n\nprint(\n  ggplot(boxcox_profile_data, aes(x = lambda, y = log_likelihood)) +\n    geom_line(color = book_line) +\n    geom_hline(\n      yintercept = likelihood_cutoff,\n      linetype = \"dashed\",\n      color = \"grey40\"\n    ) +\n    geom_vline(\n      xintercept = lambda,\n      color = nature_colors[1],\n      linetype = \"dashed\"\n    ) +\n    theme_book() +\n    labs(x = expression(lambda), y = \"轮廓对数似然\")\n)\n\n# 图　原始响应模型与 Box–Cox 变换模型的尺度–位置诊断\n\nboxcox_diagnostic_data <- dplyr::bind_rows(\n  data.frame(\n    模型 = \"原始响应\",\n    fitted = fitted(full_lm),\n    sqrt_abs_std_residual = sqrt(abs(rstandard(full_lm)))\n  ),\n  data.frame(\n    模型 = \"Box–Cox 变换响应\",\n    fitted = fitted(boxcox_lm),\n    sqrt_abs_std_residual = sqrt(abs(rstandard(boxcox_lm)))\n  )\n)\n\nprint(\n  ggplot(\n    boxcox_diagnostic_data,\n    aes(x = fitted, y = sqrt_abs_std_residual)\n  ) +\n    geom_point(color = book_blue, alpha = 0.55, size = 2) +\n    geom_smooth(\n      method = \"loess\",\n      formula = y ~ x,\n      se = FALSE,\n      color = book_ink\n    ) +\n    facet_wrap(~ 模型, scales = \"free_x\") +\n    theme_book() +\n    labs(x = \"各自响应尺度上的拟合值\", y = expression(sqrt(\"|标准化残差|\")))\n)\n\n# 6.4.2  回归模型的选择准则 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 6.4.3  逐步回归分析 ----\n# 三种搜索都使用同一数据和同一候选变量集合\nstep_null_lm <- lm(medv ~ 1, data = boston_base)\nstep_full_lm <- lm(medv ~ ., data = boston_base)\n\nforward_step_lm <- step(\n  step_null_lm,\n  direction = \"forward\",\n  scope = list(lower = formula(step_null_lm), upper = formula(step_full_lm)),\n  trace = 0\n)\nbackward_step_lm <- step(step_full_lm, direction = \"backward\", trace = 0)\nboth_step_lm <- step(\n  step_full_lm,\n  direction = \"both\",\n  scope = list(lower = formula(step_null_lm), upper = formula(step_full_lm)),\n  trace = 0\n)\n\nforward_path <- as.data.frame(forward_step_lm$anova) |>\n  dplyr::mutate(\n    步骤 = dplyr::row_number() - 1L,\n    操作 = dplyr::coalesce(as.character(Step), \"起始模型\")\n  ) |>\n  dplyr::transmute(\n    步骤,\n    操作,\n    残差自由度 = `Resid. Df`,\n    残差平方和 = `Resid. Dev`,\n    AIC\n  )\n\ncandidate_models <- list(\n  前进法 = forward_step_lm,\n  后退法 = backward_step_lm,\n  双向法 = both_step_lm\n)\nstep_summary <- purrr::imap_dfr(candidate_models, function(model, method) {\n  data.frame(\n    搜索路径 = method,\n    解释变量数 = length(attr(stats::terms(model), \"term.labels\")),\n    入选变量 = paste(attr(stats::terms(model), \"term.labels\"), collapse = \"、\"),\n    AIC = stats::AIC(model),\n    `调整 R²` = broom::glance(model)$adj.r.squared,\n    check.names = FALSE\n  )\n})\n\n# 表　AIC 前进搜索的实际路径\nprint(as.data.frame(forward_path), row.names = FALSE)\n\n# 表　不同 AIC 搜索路径得到的候选模型\nprint(as.data.frame(dplyr::select(step_summary, -入选变量)), row.names = FALSE)"
   ],
   [
    391,
    419,
    "# 6.5  多重共线性的诊断与处理 ----\n# 根据完整模型检查方差膨胀因子和容忍度。\n\n# 6.5.1  多重共线性的含义及其影响 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 6.5.2  多重共线性的诊断 ----\n# 计算 VIF 和容忍度\nvif_vals <- car::vif(full_lm)\n\n# 计算容忍度（Tolerance = 1 / VIF）\ntolerance_vals <- 1 / vif_vals\n\n# 汇总到一个数据框，便于查看\nvif_result <- data.frame(\n  变量 = names(vif_vals),\n  VIF = as.numeric(vif_vals),\n  容忍度 = as.numeric(tolerance_vals)\n)\nmax_vif_name <- vif_result$变量[which.max(vif_result$VIF)]\nmax_vif_value <- max(vif_result$VIF)\n\n# 表　完整候选模型的 VIF 与容忍度\n\nprint(as.data.frame(vif_result), row.names = FALSE)\n\n# 6.5.3  多重共线性的处理 ----\n# 阅读教材本小节，结合下一段示例理解。"
   ],
   [
    420,
    717,
    "# 6.6  岭回归、主成分回归与偏最小二乘回归 ----\n# 先完成 6.2 和 6.5，保留折号，在训练折估计中心与尺度。比较验证误差。\n\n# 6.6.1  岭回归 ----\nset.seed(20260715)\nridge_x <- model.matrix(medv ~ ., data = boston_base)[, -1]\nridge_y <- boston_base$medv\nridge_fold_id <- sample(rep(1:10, length.out = nrow(ridge_x)))\n\nridge_cv <- cv.glmnet(\n  x = ridge_x,\n  y = ridge_y,\n  alpha = 0,\n  standardize = TRUE,\n  foldid = ridge_fold_id,\n  type.measure = \"mse\"\n)\n\nselected_lambda <- ridge_cv$lambda.1se\n\n# 图　Boston 房价数据的岭回归系数路径\nridge_grid <- glmnet(\n  x = ridge_x,\n  y = ridge_y,\n  alpha = 0,\n  standardize = TRUE\n)\n\nridge_beta <- as.matrix(coef(ridge_grid))[-1, ]\nridge_path <- as.data.frame(t(ridge_beta))\nridge_path$log_lambda <- log(ridge_grid$lambda)\nridge_path_long <- ridge_path |>\n  pivot_longer(\n    cols = -log_lambda,\n    names_to = \"变量\",\n    values_to = \"系数\"\n  )\n\nprint(\n  ggplot(ridge_path_long, aes(x = log_lambda, y = 系数, color = 变量, linetype = 变量)) +\n    geom_line(linewidth = 1.1, alpha = 0.85) +\n    theme_book() +\n    scale_linetype_manual(values = setNames(\n      c(\"solid\", \"42\", \"13\", \"1342\", \"73\", \"2262\", \"44\", \"1234\",\n        \"82\", \"2232\", \"15\", \"6242\", \"3234\", \"2244\")[seq_len(ncol(ridge_x))],\n      colnames(ridge_x))) +\n    guides(color = guide_legend(ncol = 5, byrow = TRUE),\n           linetype = guide_legend(ncol = 5, byrow = TRUE)) +\n    scale_color_manual(values = setNames(grDevices::hcl.colors(ncol(ridge_x), \"Dark 3\"), colnames(ridge_x))) +\n    labs(x = \"惩罚参数的自然对数\", y = \"原单位下的回归系数\", color = \"变量\")\n)\n\n# 表　交叉验证选择的岭回归系数\nridge_coef <- as.matrix(coef(ridge_cv, s = \"lambda.1se\"))\ncoef_table <- data.frame(\n  变量 = rownames(ridge_coef),\n  系数估计值 = as.numeric(ridge_coef)\n) |>\n  mutate(\n    变量 = recode(\n      变量,\n      \"(Intercept)\" = \"截距\",\n      crim = \"人均犯罪率\",\n      zn = \"大面积住宅用地比例\",\n      indus = \"非零售商业用地比例\",\n      chas = \"是否毗邻查尔斯河\",\n      nox = \"氮氧化物浓度\",\n      rm = \"平均房间数\",\n      age = \"1940年前建成住宅比例\",\n      dis = \"至就业中心加权距离\",\n      rad = \"高速公路可达性指数\",\n      tax = \"财产税率\",\n      ptratio = \"师生比\",\n      lstat = \"原资料社会经济比例\"\n    ),\n    系数估计值 = round(系数估计值, 3)\n  )\n\nprint(as.data.frame(coef_table), row.names = FALSE)\n\n# 表　岭回归交叉验证结果\nridge_selected_index <- match(\n  c(ridge_cv$lambda.min, ridge_cv$lambda.1se), ridge_cv$lambda\n)\nridge_performance <- data.frame(\n  selection = c(\"lambda.min\", \"lambda.1se\"),\n  lambda = ridge_cv$lambda[ridge_selected_index],\n  cv_mse = ridge_cv$cvm[ridge_selected_index],\n  cv_se = ridge_cv$cvsd[ridge_selected_index],\n  cv_rmse = sqrt(ridge_cv$cvm[ridge_selected_index])\n)\nperformance_table <- ridge_performance |>\n  transmute(\n    选择规则 = selection,\n    惩罚参数 = lambda,\n    均方误差 = cv_mse,\n    误差的标准误 = cv_se,\n    均方根误差 = cv_rmse\n  ) |>\n  mutate(across(where(is.numeric), ~ round(.x, 4)))\n\nprint(as.data.frame(performance_table), row.names = FALSE)\n\n# 6.6.2  主成分回归 ----\nset.seed(20260715)\npcr_x <- boston_base |>\n  dplyr::select(-medv)\npcr_y <- boston_base$medv\npcr_fold_id <- sample(rep(1:10, length.out = nrow(pcr_x)))\ndemo_train <- pcr_fold_id != 1L\ndemo_valid <- !demo_train\ndemo_m <- 2L\n\n# 只用训练观测估计中心、尺度和主成分方向\ndemo_pca <- prcomp(\n  pcr_x[demo_train, , drop = FALSE], center = TRUE, scale. = TRUE\n)\ndemo_train_scores <- demo_pca$x[, seq_len(demo_m), drop = FALSE]\ndemo_valid_scores <- predict(\n  demo_pca, newdata = pcr_x[demo_valid, , drop = FALSE]\n)[, seq_len(demo_m), drop = FALSE]\n\n# 将响应和训练得分放在同一数据框中，再拟合回归\ndemo_train_data <- data.frame(\n  medv = pcr_y[demo_train], demo_train_scores\n)\ndemo_fit <- lm(medv ~ ., data = demo_train_data)\ndemo_prediction <- predict(\n  demo_fit, newdata = as.data.frame(demo_valid_scores)\n)\ndemo_rmse <- sqrt(mean((pcr_y[demo_valid] - demo_prediction)^2))\n\npcr_components <- seq_len(ncol(pcr_x))\npcr_oof_predictions <- matrix(\n  NA_real_,\n  nrow = nrow(pcr_x),\n  ncol = length(pcr_components)\n)\n\nfor (fold in sort(unique(pcr_fold_id))) {\n  train_index <- pcr_fold_id != fold\n  validation_index <- !train_index\n  fold_pca <- prcomp(\n    pcr_x[train_index, , drop = FALSE],\n    center = TRUE,\n    scale. = TRUE\n  )\n  train_scores <- fold_pca$x\n  validation_scores <- predict(\n    fold_pca,\n    newdata = pcr_x[validation_index, , drop = FALSE]\n  )\n\n  for (component_count in pcr_components) {\n    train_data <- data.frame(\n      medv = pcr_y[train_index],\n      train_scores[, seq_len(component_count), drop = FALSE]\n    )\n    validation_data <- data.frame(\n      validation_scores[, seq_len(component_count), drop = FALSE]\n    )\n    fold_lm <- lm(medv ~ ., data = train_data)\n    pcr_oof_predictions[validation_index, component_count] <- predict(\n      fold_lm,\n      newdata = validation_data\n    )\n  }\n}\n\npcr_cv_rmse <- vapply(\n  pcr_components,\n  function(component_count) {\n    sqrt(mean((pcr_y - pcr_oof_predictions[, component_count])^2))\n  },\n  numeric(1)\n)\nselected_pcr_components <- which.min(pcr_cv_rmse)\n\n# 用全部数据拟合供解释使用的最终候选 PCR\npca_model <- prcomp(pcr_x, center = TRUE, scale. = TRUE)\npcr_model_data <- data.frame(\n  medv = pcr_y,\n  pca_model$x[, seq_len(selected_pcr_components), drop = FALSE]\n)\npcr_model <- lm(medv ~ ., data = pcr_model_data)\npcr_cv_table <- data.frame(\n  主成分数 = pcr_components,\n  十折交叉验证RMSE = pcr_cv_rmse\n)\n\n# 图　主成分回归成分数的十折交叉验证选择\n\nprint(\n  ggplot(pcr_cv_table, aes(x = 主成分数, y = 十折交叉验证RMSE)) +\n    geom_line(color = book_line) +\n    geom_point(color = book_ink) +\n    geom_vline(\n      xintercept = selected_pcr_components,\n      linetype = \"dashed\",\n      color = nature_colors[1]\n    ) +\n    scale_x_continuous(breaks = pcr_components) +\n    theme_book() +\n    labs(x = \"保留的主成分数\", y = \"折外 RMSE（千美元）\")\n)\n\n# 表　所选 PCR 前三个主成分的载荷\n\ndisplay_pcr_components <- seq_len(min(3, selected_pcr_components))\nloadings_df <- as.data.frame(\n  pca_model$rotation[, display_pcr_components, drop = FALSE]\n) |>\n  tibble::rownames_to_column(\"变量\")\n\nprint(as.data.frame(loadings_df), row.names = FALSE)\n\n# 图　所选主成分回归模型的十折折外预测\n\npcr_prediction_data <- data.frame(\n  observed = pcr_y,\n  predicted = pcr_oof_predictions[, selected_pcr_components]\n)\n\nprint(\n  ggplot(pcr_prediction_data, aes(x = observed, y = predicted)) +\n    geom_point(color = book_blue, alpha = 0.7) +\n    geom_abline(\n      intercept = 0,\n      slope = 1,\n      color = book_ink,\n      linewidth = 1\n    ) +\n    coord_equal() +\n    theme_book() +\n    labs(x = \"观测房价中位数（千美元）\", y = \"折外预测（千美元）\")\n)\n\n# 6.6.3  偏最小二乘回归 ----\nset.seed(20260715)\npls_segments <- split(seq_len(nrow(boston_base)), ridge_fold_id)\npls_model <- pls::plsr(\n  medv ~ ., data = boston_base, scale = TRUE,\n  validation = \"CV\", segments = pls_segments,\n  ncomp = ncol(boston_base) - 1\n)\npls_rmsep <- drop(pls::RMSEP(pls_model, estimate = \"CV\")$val[1, 1, -1])\nselected_pls_components <- which.min(pls_rmsep)\n\npls_components <- seq_along(pls_rmsep)\ncoef_selected <- coef(pls_model, ncomp = selected_pls_components)\npls_cv_table <- data.frame(\n  成分数 = pls_components,\n  十折交叉验证RMSE = pls_rmsep\n)\n\n# coef() 返回缩放后解释变量的系数；除以训练尺度换回原单位\ncoef_vec <- as.numeric(coef_selected[ , , 1]) / pls_model$scale\nvar_names <- rownames(coef_selected)\npls_intercept <- drop(pls_model$Ymeans -\n  pls_model$Xmeans %*% coef_selected[ , , 1])\n\n# 用原尺度系数复算预测，确认单位换算与 predict() 一致\npls_manual_prediction <- drop(as.matrix(boston_base[, var_names]) %*%\n  coef_vec + pls_intercept)\nstopifnot(max(abs(pls_manual_prediction -\n  drop(predict(pls_model, newdata = boston_base,\n               ncomp = selected_pls_components)))) < 1e-8)\n\n# 整理为表格数据\ncoef_df2 <- data.frame(\n  变量 = var_names,\n  系数估计 = coef_vec,\n  stringsAsFactors = FALSE\n)\n\n# 图　偏最小二乘成分数的十折交叉验证选择\n\nprint(\n  ggplot(pls_cv_table, aes(x = 成分数, y = 十折交叉验证RMSE)) +\n    geom_line(color = book_line) +\n    geom_point(color = book_ink) +\n    geom_vline(\n      xintercept = selected_pls_components,\n      linetype = \"dashed\",\n      color = nature_colors[1]\n    ) +\n    scale_x_continuous(breaks = pls_components) +\n    theme_book() +\n    labs(x = \"PLS 成分数\", y = \"折外 RMSE（千美元）\")\n)\n\n# 表　交叉验证所选 PLS 模型的原尺度系数\n# 输出偏最小二乘回归系数\nprint(as.data.frame(setNames(as.data.frame(coef_df2), c(\"变量\", \"系数估计\"))), row.names = FALSE)\n\n# 6.6.4  三种回归方法的比较与选择 ----\n# 阅读教材本小节，结合下一段示例理解。"
   ],
   [
    718,
    1127,
    "# 6.7  综合案例：混凝土抗压强度的多元线性回归分析 ----\n# 从工作簿重新读数。先划分再拟合，比较按记录与按配方验证的误差。\n\n# 6.7.1  案例背景与数据整理 ----\nconcrete_data <- readxl::read_excel(\"data/Concrete_Data.xls\", sheet = \"Sheet1\")\nnames(concrete_data) <- c(\n  \"cement\", \"blast_furnace_slag\", \"fly_ash\", \"water\",\n  \"superplasticizer\", \"coarse_aggregate\", \"fine_aggregate\",\n  \"age\", \"compressive_strength\"\n)\nconcrete_data <- as.data.frame(concrete_data)\n\nstopifnot(nrow(concrete_data) == 1030L, ncol(concrete_data) == 9L)\nstopifnot(all(vapply(concrete_data, is.numeric, logical(1))))\n\n# 表　混凝土抗压强度数据预览\nprint(as.data.frame(setNames(as.data.frame(head(concrete_data, 6)), c(\"水泥\", \"矿渣\",\n    \"粉煤灰\", \"水\", \"减水剂\", \"粗骨料\", \"细骨料\", \"龄期\", \"抗压强度\"))),\n    row.names = FALSE)\n\nmissing_summary <- concrete_data |>\n  dplyr::summarise(dplyr::across(dplyr::everything(), ~ sum(is.na(.)))) |>\n  tidyr::pivot_longer(\n    cols = dplyr::everything(),\n    names_to = \"变量\",\n    values_to = \"缺失值数\"\n  )\nstopifnot(sum(missing_summary$缺失值数) == 0L)\n\nset.seed(20260715)\ntraining_index <- sample(\n  seq_len(nrow(concrete_data)),\n  size = floor(0.8 * nrow(concrete_data))\n)\nconcrete_training <- concrete_data[training_index, , drop = FALSE]\nconcrete_validation <- concrete_data[-training_index, , drop = FALSE]\n\n# 表　混凝土数据的缺失值检查\nprint(as.data.frame(display_mr_terms(missing_summary)), row.names = FALSE)\n\n# 6.7.2  变量关系的初步分析 ----\nconcrete_predictors <- setdiff(names(concrete_training), \"compressive_strength\")\nunivariate_results <- purrr::map_dfr(concrete_predictors, function(predictor) {\n  univariate_lm <- lm(\n    stats::reformulate(predictor, response = \"compressive_strength\"),\n    data = concrete_training\n  )\n  coefficient_row <- broom::tidy(univariate_lm) |>\n    dplyr::filter(term == predictor)\n  data.frame(\n    变量 = predictor,\n    系数 = coefficient_row$estimate,\n    `p 值` = coefficient_row$p.value,\n    `R²` = broom::glance(univariate_lm)$r.squared,\n    check.names = FALSE\n  )\n})\n\ncorrelation_matrix <- cor(concrete_training)\n\n# 表　训练集中的单变量回归探索结果\nunivariate_table <- univariate_results |>\n  dplyr::transmute(\n    变量,\n    系数,\n    `p 值` = format_p_value(`p 值`),\n    `R²`\n  )\n\nprint(as.data.frame(display_mr_terms(univariate_table)), row.names = FALSE)\n\n# 图　训练集中各解释变量与混凝土抗压强度的关系\n\npredictor_labels <- c(\n  cement = \"水泥含量\\n（kg/m³）\",\n  blast_furnace_slag = \"高炉矿渣\\n（kg/m³）\",\n  fly_ash = \"粉煤灰\\n（kg/m³）\",\n  water = \"用水量\\n（kg/m³）\",\n  superplasticizer = \"高效减水剂\\n（kg/m³）\",\n  coarse_aggregate = \"粗骨料\\n（kg/m³）\",\n  fine_aggregate = \"细骨料\\n（kg/m³）\",\n  age = \"养护时间\\n（天）\"\n)\n\nconcrete_long <- concrete_training |>\n  dplyr::select(dplyr::all_of(c(\"compressive_strength\", concrete_predictors))) |>\n  tidyr::pivot_longer(\n    cols = dplyr::all_of(concrete_predictors),\n    names_to = \"predictor\",\n    values_to = \"value\"\n  )\n\nprint(\n  ggplot(concrete_long, aes(x = value, y = compressive_strength)) +\n    geom_point(color = book_blue, alpha = 0.6, size = 2.8) +\n    geom_smooth(\n      method = \"lm\", formula = y ~ x, se = FALSE,\n      color = book_ink, linewidth = 1\n    ) +\n    facet_wrap(\n      ~ predictor,\n      scales = \"free_x\",\n      ncol = 3,\n      labeller = labeller(predictor = predictor_labels)\n    ) +\n    theme_book() +\n    scale_x_continuous(n.breaks = 3) +\n    theme(panel.spacing = grid::unit(1.2, \"lines\")) +\n    labs(x = NULL, y = \"抗压强度（MPa）\")\n)\n\n# 图　训练集变量相关系数矩阵\n\ncorrelation_matrix <- cor(concrete_training, use = \"complete.obs\")\ncor_df <- as.data.frame(as.table(correlation_matrix)) |>\n  dplyr::rename(Var1 = Var1, Var2 = Var2, Cor = Freq) |>\n  dplyr::filter(as.numeric(Var1) <= as.numeric(Var2))\n\nvar_labels <- c(\n  predictor_labels,\n  compressive_strength = \"抗压强度\"\n)\n\nlabel_order <- unname(var_labels[colnames(correlation_matrix)])\ncor_df$Var1_label <- factor(var_labels[as.character(cor_df$Var1)],\n                            levels = label_order)\ncor_df$Var2_label <- factor(var_labels[as.character(cor_df$Var2)],\n                            levels = rev(label_order))\n\nprint(\n  ggplot(cor_df, aes(x = Var1_label, y = Var2_label, fill = Cor)) +\n    geom_tile(color = \"white\") +\n    geom_text(aes(label = sprintf(\"%.2f\", Cor),\n                  colour = I(ifelse(abs(Cor) > 0.74, \"white\", book_ink))),\n              size = book_text_mm(), family = book_plot_family) +\n    scale_fill_book_div(\n      limits = c(-1, 1), name = \"相关系数\"\n    ) +\n    theme_book(horizontal_grid = FALSE) +\n    theme(\n      axis.text.x = element_text(angle = 45, hjust = 1),\n      axis.title.x = element_blank(),\n      axis.title.y = element_blank()\n    ) +\n    labs(x = NULL, y = NULL)\n)\n\n# 6.7.3  多元线性回归模型的建立与诊断 ----\nconcrete_full_lm <- lm(compressive_strength ~ ., data = concrete_training)\nconcrete_null_lm <- lm(compressive_strength ~ 1, data = concrete_training)\nconcrete_step_lm <- step(\n  concrete_full_lm,\n  direction = \"both\",\n  scope = list(\n    lower = formula(concrete_null_lm),\n    upper = formula(concrete_full_lm)\n  ),\n  trace = 0\n)\n\nconcrete_step_path <- as.data.frame(concrete_step_lm$anova) |>\n  dplyr::mutate(\n    步骤 = dplyr::row_number() - 1L,\n    操作 = dplyr::coalesce(as.character(Step), \"起始模型\")\n  ) |>\n  dplyr::transmute(\n    步骤,\n    操作,\n    残差自由度 = `Resid. Df`,\n    残差平方和 = `Resid. Dev`,\n    AIC\n  )\n\n# 表　训练集中的双向 AIC 搜索路径\nprint(as.data.frame(concrete_step_path), row.names = FALSE)\n\n# 表　训练集逐步候选模型的系数估计\nconcrete_step_coef_table <- broom::tidy(concrete_step_lm, conf.int = TRUE) |>\n  transmute(\n    变量 = term,\n    估计值 = estimate,\n    标准误 = std.error,\n    `t 值` = statistic,\n    `p 值` = format_p_value(p.value),\n    `95%下限` = conf.low,\n    `95%上限` = conf.high\n  )\n\nprint(as.data.frame(display_mr_terms(concrete_step_coef_table)), row.names = FALSE)\n\n# 表　训练集逐步候选模型的样本内指标\nmodel_summary <- broom::glance(concrete_step_lm)\nfinal_vars <- attr(terms(concrete_step_lm), \"term.labels\")\n\nfit_stats <- data.frame(\n  指标 = c(\"调整 R²\", \"残差标准误（MPa）\", \"F 统计量\", \"F 检验 p 值\", \"训练样本量\", \"解释变量数\"),\n  数值 = c(\n    sprintf(\"%.4f\", model_summary$adj.r.squared),\n    sprintf(\"%.2f\", model_summary$sigma),\n    sprintf(\"%.1f\", model_summary$statistic),\n    format_p_value(model_summary$p.value),\n    nrow(concrete_training),\n    length(final_vars)\n  )\n)\nprint(as.data.frame(fit_stats), row.names = FALSE)\n\nvif_values <- car::vif(concrete_step_lm)\nvif_table <- data.frame(\n  变量 = names(vif_values),\n  VIF = as.numeric(vif_values),\n  容忍度 = 1 / as.numeric(vif_values)\n)\nconcrete_max_vif_name <- vif_table$变量[which.max(vif_table$VIF)]\nconcrete_max_vif <- max(vif_table$VIF)\n\n# 表　训练集逐步候选模型的 VIF 与容忍度\nprint(as.data.frame(display_mr_terms(vif_table)), row.names = FALSE)\n\n# 图　训练集线性模型的残差与正态分位数诊断\nconcrete_aug <- broom::augment(concrete_step_lm)\nconcrete_diag <- dplyr::bind_rows(\n  data.frame(面板 = \"残差与拟合值（MPa）\", x = fitted(concrete_step_lm),\n             y = residuals(concrete_step_lm)),\n  data.frame(面板 = \"正态分位数与标准化残差\", x = qnorm(ppoints(nrow(concrete_training))),\n             y = sort(rstandard(concrete_step_lm)))\n)\nconcrete_diag$面板 <- factor(concrete_diag$面板,\n  levels = c(\"残差与拟合值（MPa）\", \"正态分位数与标准化残差\"))\nqq_sample <- quantile(rstandard(concrete_step_lm), c(0.25, 0.75))\nqq_theory <- qnorm(c(0.25, 0.75))\nqq_slope <- diff(qq_sample) / diff(qq_theory)\nqq_line <- data.frame(面板 = \"正态分位数与标准化残差\",\n                     intercept = qq_sample[1] - qq_slope * qq_theory[1], slope = qq_slope)\nqq_line$面板 <- factor(qq_line$面板, levels = levels(concrete_diag$面板))\nprint(\n  ggplot(concrete_diag, aes(x, y)) +\n    geom_point(color = book_blue, alpha = 0.6, size = 1.8) +\n    geom_smooth(data = subset(concrete_diag, 面板 == \"残差与拟合值（MPa）\"),\n                method = \"loess\", formula = y ~ x, se = FALSE, color = book_ink) +\n    geom_abline(data = qq_line, aes(intercept = intercept, slope = slope),\n                color = book_ink) +\n    facet_wrap(~ 面板, scales = \"free\") + theme_book() +\n    labs(x = NULL, y = NULL)\n)\n\n# 表　训练集线性模型中库克距离最大的三条记录\nconcrete_influence <- data.frame(\n  原记录行号 = training_index,\n  `标准化残差` = rstandard(concrete_step_lm),\n  杠杆值 = hatvalues(concrete_step_lm),\n  库克距离 = cooks.distance(concrete_step_lm)\n) |>\n  dplyr::arrange(dplyr::desc(库克距离)) |>\n  head(3)\nprint(as.data.frame(concrete_influence), row.names = FALSE)\n\n# 6.7.4  回归模型的改进与选择 ----\nadd_concrete_features <- function(data) {\n  data |>\n    dplyr::mutate(\n      cement_sq = cement^2,\n      log_age = log(age),\n      water_sq = water^2\n    )\n}\n\nconcrete_training_extended <- add_concrete_features(concrete_training)\nconcrete_validation_extended <- add_concrete_features(concrete_validation)\nconcrete_extended_lm <- lm(\n  compressive_strength ~ .,\n  data = concrete_training_extended\n)\n\nconcrete_extended_coef_table <- broom::tidy(\n  concrete_extended_lm,\n  conf.int = TRUE\n) |>\n  transmute(\n    变量 = term,\n    估计值 = estimate,\n    标准误 = std.error,\n    `t 值` = statistic,\n    `p 值` = format_p_value(p.value),\n    `95%下限` = conf.low,\n    `95%上限` = conf.high\n  )\n\n# 表　训练集扩展模型的系数估计\nprint(as.data.frame(display_mr_terms(concrete_extended_coef_table)), row.names = FALSE)\n\n# 6.7.5  模型预测效果的评价与结果分析 ----\nregression_metrics <- function(observed, predicted) {\n  data.frame(\n    RMSE = sqrt(mean((observed - predicted)^2)),\n    MAE = mean(abs(observed - predicted)),\n    `验证 R²` = 1 - sum((observed - predicted)^2) /\n      sum((observed - mean(observed))^2),\n    check.names = FALSE\n  )\n}\n\nconcrete_candidates <- list(\n  完整线性模型 = list(\n    model = concrete_full_lm,\n    validation_data = concrete_validation\n  ),\n  逐步线性模型 = list(\n    model = concrete_step_lm,\n    validation_data = concrete_validation\n  ),\n  非线性扩展模型 = list(\n    model = concrete_extended_lm,\n    validation_data = concrete_validation_extended\n  )\n)\n\nconcrete_validation_predictions <- purrr::imap_dfr(\n  concrete_candidates,\n  function(candidate, model_name) {\n    data.frame(\n      模型 = model_name,\n      observed = concrete_validation$compressive_strength,\n      predicted = predict(candidate$model, newdata = candidate$validation_data)\n    )\n  }\n)\n\nconcrete_model_comparison <- purrr::imap_dfr(\n  concrete_candidates,\n  function(candidate, model_name) {\n    prediction_rows <- concrete_validation_predictions |>\n      dplyr::filter(模型 == model_name)\n    dplyr::bind_cols(\n      data.frame(\n        模型 = model_name,\n        训练AIC = AIC(candidate$model),\n        `训练调整R²` = broom::glance(candidate$model)$adj.r.squared,\n        check.names = FALSE\n      ),\n      regression_metrics(\n        prediction_rows$observed,\n        prediction_rows$predicted\n      )\n    )\n  }\n)\n\nextended_prediction <- predict(concrete_extended_lm,\n  newdata = concrete_validation_extended)\nprint(\n  regression_metrics(concrete_validation$compressive_strength,\n                     extended_prediction)\n)\n\n# 表　三个候选模型的训练集与验证集指标\nprint(as.data.frame(concrete_model_comparison), row.names = FALSE)\n\n# 图　三个候选模型在验证集上的观测值与预测值\n\nprint(\n  ggplot(\n    concrete_validation_predictions,\n    aes(x = observed, y = predicted)\n  ) +\n    geom_point(color = book_blue, alpha = 0.7) +\n    geom_abline(\n      intercept = 0,\n      slope = 1,\n      color = book_ink,\n      linewidth = 1\n    ) +\n    facet_wrap(~ 模型, ncol = 2) +\n    coord_equal() +\n    theme_book() +\n    labs(x = \"观测抗压强度（MPa）\", y = \"验证集预测（MPa）\")\n)\n\nrecipe_columns <- names(concrete_data)[1:7]\n# 只用解释变量构造分组；同一配方的不同龄期必须进入同一部分\nrecipe_key <- apply(concrete_data[, recipe_columns], 1, paste, collapse = \"|\")\nrecipe_ids <- unique(recipe_key)\nset.seed(20261022)\ntraining_recipes <- sample(recipe_ids, floor(0.8 * length(recipe_ids)))\nrecipe_train_index <- recipe_key %in% training_recipes\nrecipe_training <- concrete_data[recipe_train_index, ]\nrecipe_validation <- concrete_data[!recipe_train_index, ]\nstopifnot(length(intersect(unique(recipe_key[recipe_train_index]),\n                          unique(recipe_key[!recipe_train_index]))) == 0L)\n\nrepeated_full_rows <- sum(duplicated(concrete_data))\nrepeated_x_rows <- sum(duplicated(concrete_data[, 1:8]))\nshared_recipe_rows <- sum(recipe_key[-training_index] %in% recipe_key[training_index])\nrecipe_full_lm <- lm(compressive_strength ~ ., data = recipe_training)\nrecipe_step_lm <- step(recipe_full_lm, direction = \"both\",\n  scope = list(lower = compressive_strength ~ 1,\n               upper = formula(recipe_full_lm)), trace = 0)\nrecipe_extended_lm <- lm(compressive_strength ~ ., data = add_concrete_features(recipe_training))\nrecipe_models <- list(完整线性模型 = recipe_full_lm, 逐步线性模型 = recipe_step_lm,\n                      非线性扩展模型 = recipe_extended_lm)\nrecipe_comparison <- purrr::imap_dfr(recipe_models, function(model, model_name) {\n  predictions <- predict(model, newdata = add_concrete_features(recipe_validation))\n  dplyr::bind_cols(data.frame(模型 = model_name),\n    regression_metrics(recipe_validation$compressive_strength, predictions))\n})\nrecipe_baseline_rmse <- sqrt(mean((recipe_validation$compressive_strength -\n                                   mean(recipe_training$compressive_strength))^2))\n\n# 表　按配方分组划分后的验证指标（误差单位为MPa）\nprint(as.data.frame(recipe_comparison), row.names = FALSE)"
   ]
  ]
 },
 {
  "id": "ch07",
  "title": "时间序列分析",
  "sections": [
   "时间序列分析概述",
   "时间序列的平稳性与基本模型",
   "时间序列的平滑与分解",
   "指数平滑法与时间序列预测",
   "综合案例：电子商务零售额的时间序列分析与预测"
  ],
  "sec": 3,
  "name": "识别季节性",
  "task": "对航空客运量作乘法分解，找出季节指数最高的月份。对比旺季和淡季调整前后的客运量。",
  "starter": "parts <- decompose(AirPassengers, type = \"multiplicative\")\nprint(parts$figure)\n# TODO 计算原序列除以季节因子后的序列并作图。",
  "packages": [
   "dplyr",
   "forecast",
   "ggplot2",
   "scales",
   "showtext",
   "tidyr",
   "tseries"
  ],
  "question": "旺季销售额上升，长期趋势也一定上升吗？",
  "data": "AirPassengers、sunspot.year 及 data 下的月均 CO₂ 和季度零售额",
  "setup": "# 运行准备 ----\nrequired_packages <- c(\"dplyr\", \"tidyr\", \"ggplot2\", \"forecast\", \"tseries\", \"showtext\", \"scales\")\nmissing_packages <- required_packages[\n  !vapply(required_packages, requireNamespace, logical(1), quietly = TRUE)\n]\nif (length(missing_packages) > 0) {\n  stop(\"请先安装本章缺少的包：\", paste(missing_packages, collapse = \", \"))\n}\nsource(\"setup.R\")\nlibrary(dplyr)\nlibrary(tidyr)\nlibrary(ggplot2)\nlibrary(forecast)\nlibrary(tseries)\n# 将十二个月分为两行，保留全部原值，避免压缩宽表字号。\nhalf_year_table <- function(wide) {\n  first <- data.frame(年份 = wide[[1]], 月份段 = \"1—6月\", wide[2:7], check.names = FALSE)\n  second <- data.frame(年份 = wide[[1]], 月份段 = \"7—12月\", wide[8:13], check.names = FALSE)\n  names(first) <- names(second) <- c(\"年份\", \"月份段\", paste0(\"第\", 1:6, \"月\"))\n  bind_rows(first, second) |> arrange(年份, 月份段)\n}",
  "snippets": [
   [
    30,
    178,
    "# 7.1  时间序列分析概述 ----\n# 建立月度序列，对照趋势和季节性。\n\n# 7.1.1  时间序列的概念与特点 ----\n# 表　本章数据范围与分析用途\ntimeseries_cases <- data.frame(\n  数据 = c(\"航空客流\", \"电子商务零售额\", \"二氧化碳浓度\", \"太阳黑子数\", \"模拟序列\"),\n  时间范围 = c(\"1949—1960年\", \"1999Q4—2025Q2\", \"1958-03—2025-08\", \"1700—1988年\", \"由代码设定\"),\n  频率与单位 = c(\"月度，千人\", \"季度，百万美元\", \"月度，ppm\", \"年度，黑子数\", \"教学数值\"),\n  用途 = c(\"图形与分解\", \"预测与验证\", \"索引与平滑\", \"中心移动平均\", \"依赖与单位根\")\n)\nprint(as.data.frame(timeseries_cases), row.names = FALSE)\n\n# 图　时间序列分析的知识结构\n# 章首插图见教材。\n\n# 7.1.2  时间序列的描述性分析指标 ----\n# 表　1949—1960 年 AirPassengers 月度航空乘客数（千人）\ndata(\"AirPassengers\")  # 加载内置数据集\n# 创建包含年份和月份的数据框\nairpassengers_df <- data.frame(\n  年份 = floor(time(AirPassengers)),\n  月份 = paste0(cycle(AirPassengers), \"月\"),\n  乘客数量 = as.vector(AirPassengers)\n)\n# 转换为宽格式\nairpassengers_wide <- airpassengers_df |>\n  pivot_wider(\n    names_from = 月份,\n    values_from = 乘客数量\n  ) |>\n  arrange(年份)\nprint(as.data.frame(half_year_table(airpassengers_wide)), row.names = FALSE)\n\n# 7.1.3  时间序列的构成要素 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 7.1.4  时间序列的建立与图形分析 ----\n# 忽略以 # 开头的说明行\nco2_raw <- read.csv(\n  \"data/co2_mm_mlo.csv\",\n  comment.char = \"#\",\n  check.names = FALSE\n)\nnames(co2_raw) <- c(\n  \"year\", \"month\", \"decimal_date\", \"average\",\n  \"deseasonalized\", \"ndays\", \"sdev\", \"uncertainty\"\n)\n\nco2_month_index <- co2_raw$year * 12L + co2_raw$month\nstopifnot(\n  nrow(co2_raw) == 810L,\n  identical(c(co2_raw$year[1], co2_raw$month[1]), c(1958L, 3L)),\n  identical(\n    c(co2_raw$year[nrow(co2_raw)], co2_raw$month[nrow(co2_raw)]),\n    c(2025L, 8L)\n  ),\n  all(diff(co2_month_index) == 1L),\n  all(co2_raw$average > 0)\n)\n\nco2_ts_full <- ts(\n  co2_raw$average,\n  start = c(co2_raw$year[1], co2_raw$month[1]),\n  frequency = 12\n)\nco2_ts <- window(co2_ts_full, start = c(1996, 1), end = c(2006, 12))\n\n# 表　1996—2006 年 Mauna Loa 月均 CO₂ 浓度（ppm）\nco2_wide_table <- data.frame(\n  年份 = floor(time(co2_ts)),\n  月份 = paste0(cycle(co2_ts), \"月\"),\n  `月均 CO2（ppm）` = as.vector(co2_ts),\n  check.names = FALSE\n) |>\n  pivot_wider(\n    names_from = 月份,\n    values_from = `月均 CO2（ppm）`\n  ) |>\n  arrange(年份)\nprint(as.data.frame(half_year_table(co2_wide_table)), row.names = FALSE)\n\n# 图　1996—2006 年 Mauna Loa 月均 CO₂ 浓度\nco2_df <- data.frame(\n  time = time(co2_ts),\n  value = as.numeric(co2_ts)\n)\nprint(\n  ggplot(co2_df, aes(x = time, y = value)) +\n    geom_line(linewidth = 1.0, color = book_line) +\n    scale_x_continuous(breaks = seq(1996, 2006, 2)) +\n    theme_book() +\n    labs(x = \"年份\", y = \"月均 CO₂ 浓度（ppm）\")\n)\n\n# 图　1949—1960 年国际航空乘客月度总数\nairpassengers_df <- data.frame(\n  time = time(AirPassengers),\n  value = as.numeric(AirPassengers)\n)\nprint(\n  ggplot(airpassengers_df, aes(x = time, y = value)) +\n    geom_line(linewidth = 1.0, color = book_line) +\n    theme_book() +\n    labs(x = \"年份\", y = \"航空乘客数（千人）\")\n)\n\n# 图　AirPassengers 按月份重排的季节图\nair_df <- data.frame(\n  passengers = as.numeric(AirPassengers),\n  year = floor(time(AirPassengers)),\n  month = factor(cycle(AirPassengers), levels = 1:12, labels = paste0(1:12, \"月\"))\n)\nyear_colors <- setNames(grDevices::colorRampPalette(\n  c(\"#65B6DF\", book_line, book_ink))(12), 1949:1960)\nprint(\n  ggplot(air_df, aes(x = month, y = passengers, group = year, color = factor(year))) +\n    geom_line(aes(linetype = factor(year)), linewidth = 0.75) +\n    geom_point(size = 1.35) +\n    theme_book() +\n    scale_linetype_manual(values = setNames(\n      c(\"solid\", \"42\", \"13\", \"1342\", \"73\", \"2262\", \"44\", \"1234\", \"82\", \"2232\", \"15\", \"6242\"),\n      1949:1960), guide = guide_legend(nrow = 2, byrow = TRUE)) +\n    scale_color_manual(values = year_colors, guide = guide_legend(nrow = 2, byrow = TRUE)) +\n    labs(x = \"月份\", y = \"航空乘客数（千人）\", color = \"年份\", linetype = \"年份\")\n)\n\n# 图　AirPassengers 季节性子序列图\nairpassengers_df <- data.frame(\n  passengers = as.numeric(AirPassengers),\n  year = floor(time(AirPassengers)),\n  month = factor(cycle(AirPassengers), levels = 1:12, labels = paste0(1:12, \"月\"))\n)\nmonth_means <- airpassengers_df |>\n  group_by(month) |>\n  summarise(passengers = mean(passengers), .groups = \"drop\")\nprint(\n  ggplot(airpassengers_df, aes(x = year, y = passengers)) +\n    geom_line(linewidth = 0.8, color = book_line) +\n    geom_point(size = 1.2, color = book_line) +\n    geom_hline(data = month_means, aes(yintercept = passengers),\n               color = nature_colors[8], linetype = \"dashed\") +\n    facet_wrap(~ month, ncol = 4) +\n    scale_x_continuous(breaks = c(1950, 1960)) +\n    labs(x = \"年份\", y = \"航空乘客数（千人）\") +\n    theme_book() +\n    theme(axis.text.x = element_text(angle = 45, hjust = 1))\n)"
   ],
   [
    179,
    315,
    "# 7.2  时间序列的平稳性与基本模型 ----\n# 模拟不同过程，比较自相关与平稳性检验。\n\n# 7.2.1  时间序列的统计特征与平稳性 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 7.2.2  时间序列的自相关分析 ----\n\n# 观察航空客运量在季节滞后上的相关性。\nprint(acf(AirPassengers, lag.max = 36, plot = FALSE))\n\n# 7.2.3  时间序列的基本模型 ----\n# 图　标准正态白噪声的一次模拟实现\nset.seed(20260715)\nwhite_noise <- ts(rnorm(240))\nwhite_noise_df <- data.frame(\n  time = as.numeric(time(white_noise)),\n  value = as.numeric(white_noise)\n)\nprint(\n  ggplot(white_noise_df, aes(x = time, y = value)) +\n    geom_hline(yintercept = 0, color = \"gray60\", linetype = \"dashed\") +\n    geom_line(linewidth = 0.7, color = book_line) +\n    theme_book() +\n    labs(x = \"时间\", y = \"模拟值\")\n)\n\n# 图　白噪声冲击与由其生成的 MA(2) 序列\nma2_series <- stats::filter(\n  white_noise,\n  filter = c(1, 0.7, -0.3),\n  sides = 1\n)\nma2_plot <- data.frame(\n  time = rep(as.numeric(time(white_noise)), 2),\n  value = c(as.numeric(white_noise), as.numeric(ma2_series)),\n  series = rep(c(\"白噪声冲击\", \"MA(2) 序列\"), each = length(white_noise))\n)\nprint(\n  ggplot(ma2_plot, aes(x = time, y = value)) +\n    geom_line(linewidth = 0.6, color = book_line, na.rm = TRUE) +\n    facet_wrap(~ series, ncol = 1) +\n    theme_book() +\n    labs(x = \"时间\", y = \"模拟值\")\n)\n\n# 图　平稳 AR(2) 过程的一次模拟实现\nset.seed(20260716)\nautoregress <- arima.sim(model = list(ar = c(1.5, -0.8)), n = 240)\nautoregress_df <- data.frame(\n  time = time(autoregress),\n  value = as.numeric(autoregress)\n)\nprint(\n  ggplot(autoregress_df, aes(x = time, y = value)) +\n    geom_line(linewidth = 0.7, color = book_line) +\n    theme_book() +\n    labs(x = \"时间\", y = \"自回归序列值\")\n)\n\n# 图　同一组随机冲击下的无漂移与带漂移随机游走\nset.seed(154)\nrandom_walk_shocks <- rnorm(200)\nrandom_walk_zero <- cumsum(random_walk_shocks)\nrandom_walk_drift <- cumsum(random_walk_shocks + 0.2)\ncombined_df <- data.frame(\n  time = rep(seq_len(200), 2),\n  value = c(random_walk_zero, random_walk_drift),\n  type = rep(c(\"不带漂移\", \"带漂移\"), each = 200)\n)\nprint(\n  ggplot(combined_df, aes(x = time, y = value, color = type, group = type, linetype = type)) +\n    geom_line(linewidth = 0.9) +\n    theme_book() +\n    scale_color_book() +\n    labs(x = \"时间\", y = \"随机游走值\", color = \"序列类型\", linetype = \"序列类型\") +\n    theme(legend.position = \"bottom\")\n)\n\n# 7.2.4  时间序列的差分与平稳性检验 ----\nrun_adf <- function(x, k = 4) {\n  warning_text <- character()\n  test <- withCallingHandlers(\n    tseries::adf.test(x, alternative = \"stationary\", k = k),\n    warning = function(w) {\n      warning_text <<- c(warning_text, conditionMessage(w))\n      invokeRestart(\"muffleWarning\")\n    }\n  )\n  list(test = test, warnings = warning_text)\n}\n\nset.seed(20260715)\nadf_n <- 240\nstationary_ar1 <- as.numeric(arima.sim(model = list(ar = 0.6), n = adf_n))\nrandom_walk <- cumsum(rnorm(adf_n))\nrandom_walk_diff <- diff(random_walk)\n\nadf_tests <- lapply(\n  list(stationary_ar1, random_walk, random_walk_diff),\n  run_adf,\n  k = 4\n)\n\n# 表　已知生成机制序列的 ADF 单位根检验\n\nadf_p_numeric <- vapply(adf_tests, function(x) x$test$p.value, numeric(1))\nadf_result <- data.frame(\n  序列 = c(\"平稳 AR(1)，系数为 0.6\", \"随机游走\", \"随机游走的一阶差分\"),\n  观测数 = c(length(stationary_ar1), length(random_walk), length(random_walk_diff)),\n  已知生成机制 = c(\"宽平稳\", \"含单位根\", \"白噪声\"),\n  滞后阶 = vapply(adf_tests, function(x) unname(x$test$parameter), numeric(1)),\n  `ADF 统计量` = vapply(adf_tests, function(x) unname(x$test$statistic), numeric(1)),\n  `近似 p 值` = ifelse(\n    adf_p_numeric <= 0.01,\n    \"< 0.01\",\n    format_p_value(adf_p_numeric)\n  ),\n  check.names = FALSE\n)\n\nstopifnot(\n  adf_p_numeric[1] <= 0.01,\n  adf_p_numeric[2] > 0.05,\n  adf_p_numeric[3] <= 0.01\n)\nprint(as.data.frame(adf_result), row.names = FALSE)\n\n# 比较趋势与季节差分后的自相关。\nair_log <- log(AirPassengers)\nair_season_diff <- diff(air_log, lag = 12)\nair_both_diff <- diff(air_season_diff, differences = 1)\nprint(acf(air_both_diff, lag.max = 36, plot = FALSE))\n\n# 7.2.5  ARMA 与 ARIMA 模型简介（选读） ----\n# 阅读教材本小节，结合下一段示例理解。"
   ],
   [
    316,
    444,
    "# 7.3  时间序列的平滑与分解 ----\n# 沿用 co2_ts，比较移动平均与航空客运量两种分解。\n\n# 7.3.1  移动平均法 ----\n# 图　1700—1988 年太阳黑子数与 11 项中心移动平均\nsunspot_ma_11 <- stats::filter(sunspot.year, rep(1 / 11, 11), sides = 2)\nsunspot_df <- data.frame(\n  year = rep(time(sunspot.year), 2),\n  value = c(as.numeric(sunspot.year), as.numeric(sunspot_ma_11)),\n  type = rep(c(\"原始数据\", \"11 项中心移动平均\"), each = length(sunspot.year))\n)\nprint(\n  ggplot(sunspot_df, aes(x = year, y = value, color = type, group = type, linetype = type)) +\n    geom_line(linewidth = 0.8, alpha = 0.9, na.rm = TRUE) +\n    scale_x_continuous(breaks = c(1700, 1800, 1900, 1980)) +\n    theme_book() +\n    scale_color_book() +\n    labs(x = \"年份\", y = \"年度太阳黑子数\", color = NULL, linetype = NULL) +\n    theme(legend.position = \"bottom\")\n)\n\n# 图　Mauna Loa CO₂ 序列的二次尾随移动平均\nm1 <- stats::filter(co2_ts, filter = rep(1/12, 12), sides = 1)\nm2 <- stats::filter(m1, filter = rep(1/12, 12), sides = 1)\ntrend <- 2 * m1 - m2\nco2_df <- data.frame(\n  year = rep(time(co2_ts), 2),\n  value = c(as.numeric(co2_ts), as.numeric(trend)),\n  type = rep(c(\"原始序列\", \"二次移动平均趋势\"), each = length(co2_ts))\n)\n\nprint(\n  ggplot(co2_df, aes(x = year, y = value, color = type, group = type, linetype = type)) +\n    geom_line(linewidth = 0.9, alpha = 0.9, na.rm = TRUE) +\n    theme_book() +\n    scale_color_book(values = c(\"原始序列\" = book_line, \"二次移动平均趋势\" = nature_colors[3])) +\n    labs(x = \"年份\", y = \"月均 CO₂ 浓度（ppm）\", color = NULL, linetype = NULL) +\n    theme(legend.position = \"bottom\")\n)\n\n# 7.3.2  时间序列的经典分解法 ----\n# 图　AirPassengers 的经典乘法分解\nclassical_air <- decompose(AirPassengers, type = \"multiplicative\")\nobserved_df <- data.frame(\n  time = as.numeric(time(AirPassengers)),\n  value = as.numeric(AirPassengers),\n  component = \"原始数据\"\n)\ntrend_df <- data.frame(\n  time = as.numeric(time(AirPassengers)),\n  value = as.numeric(classical_air$trend),\n  component = \"趋势—周期\"\n)\nseasonal_df <- data.frame(\n  time = as.numeric(time(AirPassengers)),\n  value = as.numeric(classical_air$seasonal),\n  component = \"季节性\"\n)\nrandom_df <- data.frame(\n  time = as.numeric(time(AirPassengers)),\n  value = as.numeric(classical_air$random),\n  component = \"余项\"\n)\nall_data <- rbind(observed_df, trend_df, seasonal_df, random_df)\nall_data$component <- factor(\n  all_data$component,\n  levels = c(\"原始数据\", \"趋势—周期\", \"季节性\", \"余项\")\n)\nprint(\n  ggplot(all_data, aes(x = time, y = value)) +\n    geom_line(linewidth = 0.8, color = book_line, na.rm = TRUE) +\n    theme_book() +\n    facet_wrap(\n      ~ component,\n      ncol = 1,\n      scales = \"free_y\",\n      strip.position = \"left\"\n    ) +\n    labs(x = \"年份\", y = NULL) +\n    theme(strip.placement = \"outside\")\n)\n\nair_adjusted <- AirPassengers / classical_air$seasonal\nprint(tail(cbind(原序列 = AirPassengers, 季调后 = air_adjusted), 12))\n\n# 7.3.3  基于局部回归的时间序列分解 ----\n# 图　对数 AirPassengers 序列的稳健 STL 分解\nlog_passengers <- log(AirPassengers)\nstl_log <- stl(log_passengers, s.window = \"periodic\", robust = TRUE)\noriginal_df <- data.frame(\n  time = as.numeric(time(log_passengers)),\n  value = as.numeric(log_passengers),\n  component = \"对数原始数据\"\n)\n\ntrend_df <- data.frame(\n  time = as.numeric(time(log_passengers)),\n  value = as.numeric(stl_log$time.series[, \"trend\"]),\n  component = \"趋势—周期\"\n)\n\nseasonal_df <- data.frame(\n  time = as.numeric(time(log_passengers)),\n  value = as.numeric(stl_log$time.series[, \"seasonal\"]),\n  component = \"季节性\"\n)\n\nremainder_df <- data.frame(\n  time = as.numeric(time(log_passengers)),\n  value = as.numeric(stl_log$time.series[, \"remainder\"]),\n  component = \"余项\"\n)\nall_data <- rbind(original_df, trend_df, seasonal_df, remainder_df)\nall_data$component <- factor(all_data$component,\n                             levels = c(\"对数原始数据\", \"趋势—周期\", \"季节性\", \"余项\"))\nprint(\n  ggplot(all_data, aes(x = time, y = value)) +\n    geom_line(linewidth = 0.8, color = book_line, na.rm = TRUE) +\n    theme_book() +\n    facet_wrap(\n      ~ component,\n      ncol = 1,\n      scales = \"free_y\",\n      strip.position = \"left\"\n    ) +\n    labs(x = \"年份\", y = NULL) +\n    theme(strip.placement = \"outside\")\n)"
   ],
   [
    445,
    728,
    "# 7.4  指数平滑法与时间序列预测 ----\n# 先按时间划分航空数据，再比较各预测方法和区间。\n\n# 7.4.1  简单指数平滑法 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 7.4.2  Holt 线性趋势指数平滑法 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 7.4.3  Holt–Winters 季节指数平滑法 ----\n# 划分训练集和验证集\nair_train <- window(\n  AirPassengers, end = c(1959, 12)\n)\n\nair_validation <- window(\n  AirPassengers, start = c(1960, 1)\n)\n\nair_h <- length(air_validation)       # 预测步长\n\n# 简单指数平滑法\nair_ses_fit <- HoltWinters(\n  air_train, beta = FALSE, gamma = FALSE\n)\n\n# Holt线性趋势指数平滑法\nair_holt_fit <- HoltWinters(\n  air_train, gamma = FALSE\n)\n\n# Holt-Winters加法季节模型\nair_hw_add_fit <- HoltWinters(\n  air_train, seasonal = \"additive\"\n)\n\n# Holt-Winters乘法季节模型\nair_hw_mul_fit <- HoltWinters(\n  air_train, seasonal = \"multiplicative\"\n)\n\n# 将不同的指数平滑模型存入列表\nair_smoothing_models <- list(\n  \"简单指数平滑\" = air_ses_fit,\n  \"Holt 线性趋势\" = air_holt_fit,\n  \"Holt–Winters 加法\" = air_hw_add_fit,\n  \"Holt–Winters 乘法\" = air_hw_mul_fit\n)\n\n# 分别计算未来12个月的预测值及95%预测区间\nair_forecasts <- lapply(\n  air_smoothing_models,\n  function(model) {\n    forecast::forecast(\n      model, h = air_h, level = 95\n    )\n  }\n)\n\n# 提取各模型的点预测值\nair_predictions <- sapply(\n  air_forecasts,\n  function(x) as.numeric(x$mean)\n)\n\n# 表　不同指数平滑模型的平滑系数估计结果\nformat_smoothing_parameter <- function(x) {\n  if (is.null(x) || identical(x, FALSE)) {\n    return(\"—\")\n  }\n  sprintf(\"%.4f\", as.numeric(x))\n}\n\nair_parameters <- data.frame(\n  预测方法 = names(air_smoothing_models),\n  alpha = vapply(\n    air_smoothing_models,\n    function(x) format_smoothing_parameter(x$alpha),\n    character(1)\n  ),\n  beta = vapply(\n    air_smoothing_models,\n    function(x) format_smoothing_parameter(x$beta),\n    character(1)\n  ),\n  gamma = vapply(\n    air_smoothing_models,\n    function(x) format_smoothing_parameter(x$gamma),\n    character(1)\n  ),\n  row.names = NULL\n)\n\nprint(as.data.frame(setNames(as.data.frame(air_parameters), c(\"预测方法\", \"水平平滑系数\",\n    \"趋势平滑系数\", \"季节平滑系数\"))), row.names = FALSE)\n\n# 表　不同指数平滑方法对 1960 年各月国际航空客运量的预测结果（千人次）\nair_prediction_table <- data.frame(\n  月份 = paste0(1:12, \"月\"),\n  实际值 = as.numeric(air_validation),\n  简单指数平滑 = air_predictions[, 1],\n  Holt线性趋势 = air_predictions[, 2],\n  加法季节模型 = air_predictions[, 3],\n  乘法季节模型 = air_predictions[, 4],\n  check.names = FALSE\n)\n\nprint(as.data.frame(air_prediction_table), row.names = FALSE)\n\n# 图　不同指数平滑方法对 1960 年国际航空客运量的预测\nair_prediction_plot <- dplyr::bind_rows(\n  lapply(seq_along(air_forecasts), function(i) {\n    data.frame(\n      month = 1:12,\n      observed = as.numeric(air_validation),\n      predicted = air_predictions[, i],\n      method = names(air_forecasts)[i]\n    )\n  })\n)\n\nair_prediction_plot$method <- factor(\n  air_prediction_plot$method,\n  levels = names(air_forecasts)\n)\n\nprint(\n  ggplot(air_prediction_plot, aes(x = month)) +\n    geom_line(\n      aes(y = observed, color = \"实际值\"),\n      linewidth = 0.8\n    ) +\n    geom_point(\n      aes(y = observed, color = \"实际值\"),\n      size = 1.8\n    ) +\n    geom_line(\n      aes(y = predicted, color = \"预测值\"),\n      linewidth = 0.9,\n      linetype = \"dashed\"\n    ) +\n    geom_point(\n      aes(y = predicted, color = \"预测值\"),\n      shape = 17, size = 1.8\n    ) +\n    facet_wrap(~ method, ncol = 2) +\n    scale_x_continuous(breaks = 1:12) +\n    guides(color = guide_legend(override.aes = list(\n      linetype = c(\"solid\", \"dashed\"), shape = c(16, 17)))) +\n    scale_color_manual(\n      breaks = c(\"实际值\", \"预测值\"),\n      values = c(\n        \"实际值\" = book_line,\n        \"预测值\" = book_orange\n      )\n    ) +\n    theme_book() +\n    labs(\n      x = \"月份\",\n      y = \"航空客运量（千人次）\",\n      color = NULL\n    ) +\n    theme(\n      legend.position = \"bottom\"\n    )\n)\n\n# 7.4.4  预测效果的评价 ----\n# 定义预测误差评价函数\nforecast_metrics <- function(observed, predicted) {\n  observed <- as.numeric(observed)\n  predicted <- as.numeric(predicted)\n\n  stopifnot(\n    length(observed) == length(predicted),\n    all(is.finite(observed)),\n    all(is.finite(predicted))\n  )\n\n  error <- observed - predicted\n\n  data.frame(\n    RMSE = sqrt(mean(error^2)),\n    MAE = mean(abs(error)),\n    MAPE = if (any(observed == 0)) {\n      NA_real_\n    } else {\n      mean(abs(error / observed)) * 100\n    }\n  )\n}\n\n# 采用朴素法和季节朴素法进行预测\nair_naive <- forecast::naive(\n  air_train, h = air_h\n)\n\nair_snaive <- forecast::snaive(\n  air_train, h = air_h\n)\n\n# 汇总各方法的预测结果\nair_all_forecasts <- c(\n  list(\n    \"朴素法\" = air_naive,\n    \"季节朴素法\" = air_snaive\n  ),\n  air_forecasts\n)\n\n# 计算各方法的预测误差评价指标\nair_accuracy <- dplyr::bind_rows(\n  lapply(names(air_all_forecasts), function(method) {\n    data.frame(\n      预测方法 = method,\n      forecast_metrics(\n        air_validation,\n        air_all_forecasts[[method]]$mean\n      )\n    )\n  })\n)\n\n# 表　不同预测方法对国际航空客运量的预测误差比较\nprint(as.data.frame(setNames(as.data.frame(air_accuracy), c(\"预测方法\", \"RMSE（千人次）\",\n    \"MAE（千人次）\", \"MAPE（%）\"))), row.names = FALSE)\n\n# 提取Holt-Winters乘法季节模型的预测结果\nair_hw_interval <- air_forecasts[[\"Holt–Winters 乘法\"]]\n\n# 整理实际值、点预测值及95%预测区间\nair_interval_df <- data.frame(\n  month = 1:12,\n  observed = as.numeric(air_validation),\n  predicted = as.numeric(air_hw_interval$mean),\n  lower = as.numeric(air_hw_interval$lower[, \"95%\"]),\n  upper = as.numeric(air_hw_interval$upper[, \"95%\"])\n)\n\n# 图　1960 年国际航空客运量的点预测及 95% 预测区间\nprint(\n  ggplot(air_interval_df, aes(x = month)) +\n    geom_ribbon(\n      aes(ymin = lower, ymax = upper),\n      fill = book_pale, alpha = 0.85\n    ) +\n    geom_line(\n      aes(y = observed, color = \"实际值\"),\n      linewidth = 0.9\n    ) +\n    geom_point(\n      aes(y = observed, color = \"实际值\"),\n      size = 2\n    ) +\n    geom_line(\n      aes(y = predicted, color = \"预测值\"),\n      linewidth = 0.9, linetype = \"dashed\"\n    ) +\n    geom_point(\n      aes(y = predicted, color = \"预测值\"),\n      shape = 17, size = 2\n    ) +\n    guides(color = guide_legend(override.aes = list(\n      linetype = c(\"solid\", \"dashed\"), shape = c(16, 17)))) +\n    scale_color_manual(\n      breaks = c(\"实际值\", \"预测值\"),\n      values = c(\n        \"实际值\" = book_line,\n        \"预测值\" = book_orange\n      )\n    ) +\n    scale_x_continuous(\n      breaks = 1:12,\n      labels = paste0(1:12, \"月\")\n    ) +\n    theme_book() +\n    labs(\n      x = \"月份\",\n      y = \"航空客运量（千人次）\",\n      color = NULL\n    ) +\n    theme(legend.position = \"bottom\")\n)"
   ],
   [
    729,
    979,
    "# 7.5  综合案例：电子商务零售额的时间序列分析与预测 ----\n# 按季度划分零售数据，检查训练残差、留出误差和全样本外推。\n\n# 7.5.1  案例背景与数据整理 ----\n# 读取数据并按日期排序\nretail_raw <- read.csv(\"data/ECOMNSA.csv\") |>\n  mutate(observation_date = as.Date(observation_date)) |>\n  arrange(observation_date)\n\n# 核对起止日期、季度连续性及零售额的取值\nretail_date <- retail_raw$observation_date\nretail_year <- as.integer(format(retail_date, \"%Y\"))\nretail_month <- as.integer(format(retail_date, \"%m\"))\nretail_quarter <- (retail_month - 1L) %/% 3L + 1L\nretail_index <- 4L * retail_year + retail_quarter\n\nstopifnot(\n  nrow(retail_raw) == 103L,\n  retail_date[1] == as.Date(\"1999-10-01\"),\n  retail_date[103] == as.Date(\"2025-04-01\"),\n  all(diff(retail_index) == 1L),\n  all(is.finite(retail_raw$ECOMNSA)),\n  all(retail_raw$ECOMNSA > 0)\n)\n\n# 建立季度时间序列，按时间顺序划分训练集和验证集\nretail_ts <- ts(retail_raw$ECOMNSA, start = c(1999, 4), frequency = 4)\nretail_train <- window(retail_ts, end = c(2022, 2))\nretail_validation <- window(retail_ts, start = c(2022, 3))\nretail_validation_h <- length(retail_validation)\n\n# 将季度表示为“年份Q季度序号”\nretail_period <- function(x) {\n  paste0(as.integer(time(x)), \"Q\", as.integer(cycle(x)))\n}\n\n# 7.5.2  零售额的变化特征分析 ----\nretail_decomp <- decompose(retail_train, type = \"multiplicative\")\nretail_season <- 100 * tapply(\n  as.numeric(retail_decomp$seasonal),\n  as.integer(cycle(retail_train)), mean\n)\n\n# 图　美国电子商务季度零售额及其变化趋势（1999 年第 4 季度至 2022 年第 2 季度）\nretail_training_plot <- data.frame(\n  year = as.numeric(time(retail_train)),\n  sales = as.numeric(retail_train),\n  trend = as.numeric(retail_decomp$trend)\n)\nprint(\n  ggplot(retail_training_plot, aes(year)) +\n    geom_line(aes(y = sales, colour = \"季度零售额\", linetype = \"季度零售额\"), linewidth = 0.7) +\n    geom_line(aes(y = trend, colour = \"趋势循环项\", linetype = \"趋势循环项\"), linewidth = 0.8, na.rm = TRUE) +\n    scale_color_book(values = c(\"季度零售额\" = book_line, \"趋势循环项\" = book_orange)) +\n    scale_linetype_manual(values = c(\"季度零售额\" = \"solid\",\n                                     \"趋势循环项\" = \"dashed\")) +\n    scale_y_continuous(labels = scales::label_number(big.mark = \",\")) +\n    labs(x = \"年份\", y = \"零售额（百万美元）\", linetype = NULL, colour = NULL) +\n    theme_book() +\n    theme(legend.position = \"bottom\")\n)\n\n# 7.5.3  预测模型的建立与诊断 ----\nretail_add_train <- HoltWinters(retail_train, seasonal = \"additive\")\nretail_hw_train <- HoltWinters(retail_train, seasonal = \"multiplicative\")\n\n# 提取两种模型的一步预测残差\nretail_add_res <- residuals(retail_add_train)\nretail_hw_res <- residuals(retail_hw_train)\n\n# 计算残差的前 12 阶样本自相关系数\nretail_acf <- function(e) {\n  a <- acf(as.numeric(e), lag.max = 12, plot = FALSE)\n  as.numeric(a$acf)[-1]\n}\nretail_add_acf <- retail_acf(retail_add_res)\nretail_hw_acf <- retail_acf(retail_hw_res)\n\n# 图　加法模型和乘法模型的训练期残差及其样本自相关系数\nretail_diag <- function(e, a, model) {\n  bind_rows(\n    data.frame(x = as.numeric(time(e)), y = as.numeric(e),\n               panel = paste0(model, \"残差（百万美元）\"), type = 1),\n    data.frame(x = 1:12, y = a,\n               panel = paste0(model, \"自相关系数（滞后期数）\"), type = 2)\n  )\n}\nretail_diag_plot <- bind_rows(\n  retail_diag(retail_add_res, retail_add_acf, \"加法模型\"),\n  retail_diag(retail_hw_res, retail_hw_acf, \"乘法模型\")\n)\nretail_diag_plot$panel <- factor(retail_diag_plot$panel,\n                               levels = unique(retail_diag_plot$panel))\nprint(\n  ggplot(retail_diag_plot, aes(x, y)) +\n    geom_hline(yintercept = 0, color = \"grey60\") +\n    geom_line(data = subset(retail_diag_plot, type == 1),\n              color = book_line, linewidth = 0.6) +\n    geom_segment(data = subset(retail_diag_plot, type == 2),\n                 aes(xend = x, yend = 0), color = book_line,\n                 linewidth = 0.8) +\n    facet_wrap(~ panel, ncol = 2, scales = \"free\") +\n    scale_x_continuous(breaks = function(limits) {\n      if (max(limits) < 20) c(1, 4, 8, 12) else seq(2000, 2020, 5)\n    }) +\n    labs(x = NULL, y = NULL) +\n    theme_book()\n)\n\n# 7.5.4  模型预测效果的比较 ----\n# 从同一预测起点连续预测 12 个季度\nretail_pred <- list(\n  季节朴素法 = forecast::snaive(retail_train, h = retail_validation_h)$mean,\n  加法模型 = forecast::forecast(retail_add_train, h = retail_validation_h)$mean,\n  乘法模型 = forecast::forecast(retail_hw_train, h = retail_validation_h)$mean\n)\n\n# 调用第 7.4 节定义的函数计算预测误差指标\nretail_actual <- as.numeric(retail_validation)\nretail_q4 <- as.integer(cycle(retail_validation)) == 4L\nretail_score <- function(method) {\n  p <- as.numeric(retail_pred[[method]])\n  err <- retail_actual - p\n  data.frame(\n    方法 = method,\n    forecast_metrics(retail_actual, p),\n    第四季度MAE = mean(abs(err[retail_q4]))\n  )\n}\nretail_scores <- bind_rows(\n  lapply(names(retail_pred), retail_score)\n)\n\n# 按验证期 RMSE 选择预测方法\nretail_best <- which.min(retail_scores$RMSE)\nretail_method <- retail_scores$方法[retail_best]\n\n# 表　三种方法对美国电子商务季度零售额的预测误差比较\nprint(as.data.frame(setNames(as.data.frame(retail_scores), c(\"预测方法\", \"RMSE\", \"MAE\",\n    \"MAPE（%）\", \"第 4 季度 MAE\"))), row.names = FALSE)\n\n# 图　验证期美国电子商务季度零售额的实际值与三种方法的预测值\nretail_validation_plot <- data.frame(\n  index = seq_along(retail_actual), 实际值 = retail_actual,\n  lapply(retail_pred, as.numeric), check.names = FALSE\n) |>\n  pivot_longer(-index, names_to = \"method\", values_to = \"sales\")\nprint(\n  ggplot(retail_validation_plot, aes(index, sales, color = method,\n                                     linetype = method)) +\n    geom_line(linewidth = 0.8) +\n    geom_point(data = subset(retail_validation_plot, method == \"实际值\"),\n               size = 1.8) +\n    scale_color_manual(values = c(\"实际值\" = book_line, \"季节朴素法\" = book_orange,\n                                  \"加法模型\" = nature_colors[3],\n                                  \"乘法模型\" = nature_colors[4])) +\n    scale_linetype_manual(values = c(\"实际值\" = \"solid\", \"季节朴素法\" = \"dotted\",\n                                     \"加法模型\" = \"longdash\", \"乘法模型\" = \"dotdash\")) +\n    scale_x_continuous(breaks = seq_along(retail_actual),\n                       labels = retail_period(retail_validation)) +\n    scale_y_continuous(labels = scales::label_number(big.mark = \",\")) +\n    labs(x = \"季度\", y = \"零售额（百万美元）\", color = NULL, linetype = NULL) +\n    theme_book() +\n    theme(legend.position = \"bottom\",\n          axis.text.x = element_text(angle = 45, hjust = 1))\n)\n\nretail_gain <- 100 * (1 - min(retail_scores$RMSE) / retail_scores$RMSE[1])\nretail_peak_best <- which.min(retail_scores$第四季度MAE)\nretail_error <- retail_actual - as.numeric(retail_pred[[retail_method]])\nretail_max <- which.max(abs(retail_error))\nretail_direction <- if (retail_error[retail_max] > 0) \"低估\" else \"高估\"\n\n# 7.5.5  零售额预测与结果分析 ----\n# 根据验证结果，利用全部数据更新预测\nif (retail_method == \"季节朴素法\") {\n  retail_forecast <- forecast::snaive(retail_ts, h = 12, level = c(80, 95))\n} else {\n  retail_type <- if (retail_method == \"加法模型\") \"additive\" else \"multiplicative\"\n  retail_hw_full <- HoltWinters(retail_ts, seasonal = retail_type)\n  retail_forecast <- forecast::forecast(\n    retail_hw_full, h = 12, level = c(80, 95)\n  )\n}\n\n# 表　美国电子商务季度零售额的点预测值与预测区间（单位为百万美元）\nretail_forecast_table <- data.frame(\n  预测期 = retail_period(retail_forecast$mean),\n  点预测值 = as.numeric(retail_forecast$mean),\n  `80% 下限` = as.numeric(retail_forecast$lower[, \"80%\"]),\n  `80% 上限` = as.numeric(retail_forecast$upper[, \"80%\"]),\n  `95% 下限` = as.numeric(retail_forecast$lower[, \"95%\"]),\n  `95% 上限` = as.numeric(retail_forecast$upper[, \"95%\"]),\n  check.names = FALSE\n)\nprint(as.data.frame(retail_forecast_table), row.names = FALSE)\n\n# 图　美国电子商务季度零售额的历史观测值及未来 12 个季度的预测结果\nretail_recent <- window(retail_ts, start = c(2020, 1))\nretail_history_plot <- data.frame(\n  year = as.numeric(time(retail_recent)), sales = as.numeric(retail_recent)\n)\nretail_future_plot <- data.frame(\n  year = as.numeric(time(retail_forecast$mean)),\n  sales = as.numeric(retail_forecast$mean),\n  lower_80 = as.numeric(retail_forecast$lower[, \"80%\"]),\n  upper_80 = as.numeric(retail_forecast$upper[, \"80%\"]),\n  lower_95 = as.numeric(retail_forecast$lower[, \"95%\"]),\n  upper_95 = as.numeric(retail_forecast$upper[, \"95%\"])\n)\nretail_line <- bind_rows(tail(retail_history_plot, 1), retail_future_plot)\nprint(\n  ggplot(retail_future_plot, aes(year)) +\n    geom_ribbon(aes(ymin = lower_95, ymax = upper_95, fill = \"95%\")) +\n    geom_ribbon(aes(ymin = lower_80, ymax = upper_80, fill = \"80%\")) +\n    geom_line(data = retail_history_plot, aes(y = sales),\n              color = book_line, linewidth = 0.8) +\n    geom_line(data = retail_line, aes(y = sales),\n              color = book_orange, linetype = \"42\", linewidth = 0.9) +\n    geom_vline(xintercept = max(time(retail_ts)), linetype = \"dashed\") +\n    scale_fill_manual(values = c(\"95%\" = book_pale, \"80%\" = \"#73C0EF\"),\n                      breaks = c(\"80%\", \"95%\"), name = \"预测区间\") +\n    scale_x_continuous(breaks = 2020:2028) +\n    scale_y_continuous(labels = scales::label_number(big.mark = \",\")) +\n    labs(x = \"年份\", y = \"零售额（百万美元）\") +\n    theme_book() +\n    theme(legend.position = \"bottom\")\n)\n\nretail_point <- as.numeric(retail_forecast$mean)\nretail_q1_2025 <- as.numeric(window(retail_ts, start = c(2025, 1), end = c(2025, 1)))\nretail_qoq <- 100 * (retail_point[3] / retail_point[2] - 1)\nretail_yoy <- 100 * (retail_point[3] / retail_q1_2025 - 1)\nretail_change <- function(x) {\n  if (abs(x) < 0.005) return(\"基本持平\")\n  paste0(if (x > 0) \"增长\" else \"下降\", sprintf(\"%.2f%%\", abs(x)))\n}\n\n# 核对固定预测起点、评价期和最终预测区间\nstopifnot(\n  length(retail_train) == 91L, retail_validation_h == 12L,\n  all(end(retail_train) == c(2022, 2)), sum(retail_q4) == 3L,\n  nrow(retail_scores) == 3L, all(is.finite(as.matrix(retail_scores[, -1]))),\n  all(vapply(retail_pred, function(x) {\n    identical(retail_period(x), retail_period(retail_validation))\n  }, logical(1))),\n  nrow(retail_forecast_table) == 12L,\n  all(retail_forecast_table$预测期[c(1, 12)] == c(\"2025Q3\", \"2028Q2\")),\n  all(retail_future_plot$lower_95 <= retail_future_plot$lower_80),\n  all(retail_future_plot$upper_95 >= retail_future_plot$upper_80)\n)"
   ]
  ]
 },
 {
  "id": "ch08",
  "title": "统计指数",
  "sections": [
   "统计指数概述",
   "统计指数的编制方法",
   "指数体系与因素分析",
   "平均指标指数体系及其因素分析",
   "多指标综合评价方法",
   "综合案例：地区经济社会发展水平的综合评价"
  ],
  "sec": 2,
  "name": "权数怎样影响指数",
  "task": "分别用基期和报告期销量作权数编制价格指数。改变商品 B 的报告期销量，哪一个指数会变？",
  "starter": "goods_data <- read.csv(\"data/goods.csv\", fileEncoding = \"UTF-8\")\ng <- goods_data\nprint(with(g, sum(p1*q0) / sum(p0*q0)))\n# TODO 用 q1 替换 q0，再把 g$q1[2] 加倍并复算。",
  "packages": [
   "dplyr",
   "ggplot2",
   "patchwork",
   "showtext",
   "tidyr"
  ],
  "question": "使用同一份价格资料，换一组权数会怎样？",
  "data": "脚本内价格、销量、工资和地区指标，data 中有对应 CSV",
  "setup": "# 运行准备 ----\nrequired_packages <- c(\"dplyr\", \"tidyr\", \"ggplot2\", \"patchwork\", \"showtext\")\nmissing_packages <- required_packages[\n  !vapply(required_packages, requireNamespace, logical(1), quietly = TRUE)\n]\nif (length(missing_packages) > 0) {\n  stop(\"请先安装缺少的包：\", paste(missing_packages, collapse = \"、\"))\n}\nsource(\"setup.R\")\nlibrary(dplyr)\nlibrary(tidyr)\nlibrary(patchwork)\n\n# 图　统计指数的知识结构\n# 章首插图见教材。",
  "snippets": [
   [
    24,
    41,
    "# 8.1  统计指数概述 ----\n# 识别比较对象与基期。\n\n# 8.1.1  统计指数的概念及作用 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 8.1.2  统计指数的分类 ----\n# 表　统计指数的主要分类维度\nprint(as.data.frame(data.frame(分类维度 = c(\"对象范围\", \"指标性质\", \"编制方法\"),\n    主要类型 = c(\"个体指数、类指数、总指数\", \"数量指标指数、质量指标指数、价值指标指数\",\n        \"综合指数、加权平均指数\"), 说明 = c(\"分别反映单个对象、同类对象和总体的变动\",\n        \"“质量指标”是价格、单位成本等水平指标的历史术语，不是产品质量优劣\",\n        \"区别在于先汇总总量，还是先计算个体指数再加权\"), check.names = FALSE)),\n    row.names = FALSE)\n\n# 8.1.3  统计指数的编制原则 ----\n# 阅读教材本小节，结合下一段示例理解。"
   ],
   [
    42,
    104,
    "# 8.2  统计指数的编制方法 ----\n# 指数按基期为 1 计算，增幅为指数减 1。仅在比较图中将基准换成 100。\n\n# 8.2.1  综合指数 ----\n# 表　商品价格与销售量数据\ngoods_data <- data.frame(\n  product = c(\"A\", \"B\", \"C\"),\n  p0 = c(10, 20, 30),\n  p1 = c(12, 18, 33),\n  q0 = c(200, 150, 100),\n  q1 = c(220, 180, 110)\n)\ngoods_values <- with(goods_data, c(\n  p0q0 = sum(p0 * q0), p1q1 = sum(p1 * q1),\n  p1q0 = sum(p1 * q0), p0q1 = sum(p0 * q1)\n))\ngoods_indices <- with(as.list(goods_values), c(\n  laspeyres_price = p1q0 / p0q0,\n  paasche_price = p1q1 / p0q1,\n  laspeyres_quantity = p0q1 / p0q0,\n  paasche_quantity = p1q1 / p1q0,\n  value = p1q1 / p0q0\n))\ngoods_indices <- c(goods_indices,\n  fisher_price = sqrt(goods_indices[[\"laspeyres_price\"]] *\n                        goods_indices[[\"paasche_price\"]]),\n  fisher_quantity = sqrt(goods_indices[[\"laspeyres_quantity\"]] *\n                           goods_indices[[\"paasche_quantity\"]])\n)\nstopifnot(\n  goods_indices[[\"laspeyres_price\"]] > goods_indices[[\"paasche_price\"]],\n  isTRUE(all.equal(\n    goods_indices[[\"laspeyres_quantity\"]] * goods_indices[[\"paasche_price\"]],\n    goods_indices[[\"value\"]]\n  )),\n  isTRUE(all.equal(\n    goods_indices[[\"paasche_quantity\"]] * goods_indices[[\"laspeyres_price\"]],\n    goods_indices[[\"value\"]]\n  )),\n  isTRUE(all.equal(\n    goods_indices[[\"fisher_price\"]] * goods_indices[[\"fisher_quantity\"]],\n    goods_indices[[\"value\"]]\n  ))\n)\nprint(as.data.frame(rename(goods_data, 商品 = product, 基期价格 = p0, 报告期价格 = p1,\n    基期销量 = q0, 报告期销量 = q1)), row.names = FALSE)\n\n# 8.2.2  平均指数 ----\ngoods_reverse_example <- data.frame(\n  p0 = c(1, 1), p1 = c(2, 1), q0 = c(1, 1), q1 = c(2, 1)\n)\ngoods_reverse_indices <- with(goods_reverse_example, c(\n  laspeyres_price = sum(p1 * q0) / sum(p0 * q0),\n  paasche_price = sum(p1 * q1) / sum(p0 * q1)\n))\nstopifnot(\n  goods_reverse_indices[[\"paasche_price\"]] >\n    goods_reverse_indices[[\"laspeyres_price\"]]\n)\n\n# 8.2.3  常用的价格指数 ----\n# 阅读教材本小节，结合下一段示例理解。"
   ],
   [
    105,
    273,
    "# 8.3  指数体系与因素分析 ----\n# 计算四个总额并核对乘法与差额分解。\n\n# 8.3.1  指数体系 ----\n# 表　总量与两个因素的对应关系\nprint(as.data.frame(data.frame(总量 = c(\"销售额\", \"总成本\", \"总产值\", \"消费支出\"),\n    数量因素 = c(\"销售量\", \"产量\", \"产品产量\", \"消费数量\"), 水平因素 = c(\"价格\",\n        \"单位成本\", \"产品价格\", \"消费价格\"))), row.names = FALSE)\n\n# 8.3.2  因素分析的基本方法 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 8.3.3  商品销售额变动的因素分析 ----\n# 表　各类家电价格指数与销售额数据\nprint(as.data.frame(appliance_data <- data.frame(家电类型 = c(\"冰箱\", \"洗衣机\", \"空调\",\n    \"电视\"), `价格指数 I_p(%)` = c(105, 102, 110, 98), `基期销售额 p0q0(万元)` = c(500,\n    400, 800, 600), `报告期销售额 p1q1(万元)` = c(550, 420, 920, 580), check.names = FALSE)),\n    row.names = FALSE)\n\n# 将表中的百分数价格指数转换为比例\nappliance_data <- appliance_data |>\n  dplyr::mutate(I_p = `价格指数 I_p(%)` / 100) |>\n  dplyr::rename(\n    p0q0 = `基期销售额 p0q0(万元)`,\n    p1q1 = `报告期销售额 p1q1(万元)`\n  )\n\n# 基期金额用于算术加权，报告期金额用于调和加权\nweighted_arithmetic <- with(appliance_data,\n  sum(I_p * p0q0) / sum(p0q0)\n)\nweighted_harmonic <- with(appliance_data,\n  sum(p1q1) / sum(p1q1 / I_p)\n)\n\nweighted_index <- data.frame(\n  指数类型 = c(\n    \"加权算术平均价格指数（拉斯贝尔）\",\n    \"加权调和平均价格指数（帕氏）\"\n  ),\n  指数值 = c(weighted_arithmetic, weighted_harmonic)\n)\n\n# 表　家电卖场的加权价格指数\nprint(as.data.frame(weighted_index), row.names = FALSE)\n\n# 图　家电卖场两种加权价格指数\n# 4. 绘制指数对比图（以基准 100 为起点，避免柱形图被坐标范围裁切）\np_index <- weighted_index |>\n  dplyr::mutate(指数值 = 100 * 指数值) |>\n  mutate(\n    指数类型显示 = c(\n      \"加权算术平均价格指数\\n（拉斯贝尔）\",\n      \"加权调和平均价格指数\\n（帕氏）\"\n    ),\n    指数类型显示 = factor(指数类型显示, levels = rev(指数类型显示)),\n    上涨幅度 = 指数值 - 100\n  ) |>\n  ggplot(aes(y = 指数类型显示, color = 指数类型)) +\n  geom_vline(xintercept = 100, linetype = \"dashed\", linewidth = 0.6, color = \"#7A8793\") +\n  geom_segment(\n    aes(x = 100, xend = 指数值, yend = 指数类型显示),\n    linewidth = 3,\n    lineend = \"round\",\n    alpha = 0.32\n  ) +\n  geom_point(aes(x = 指数值), size = 2.6) +\n  geom_text(\n    aes(x = 指数值, label = sprintf(\"%.2f  +%.2f%%\", 指数值, 上涨幅度)),\n    nudge_x = 0.15,\n    size = book_text_mm(), family = book_plot_family,\n    hjust = 0\n  ) +\n  scale_color_book() +\n  scale_x_continuous(\n    limits = c(99.8, 107.4),\n    breaks = seq(100, 106, by = 1),\n    expand = expansion(mult = c(0, 0))\n  ) +\n  theme_book() +\n  labs(\n    title = \"家电卖场加权价格指数对比\",\n    x = \"指数值（基期 = 100）\",\n    y = \"指数类型\",\n    color = \"指数类型\"\n  ) +\n  theme(\n    legend.position = \"none\",\n    panel.grid.major.y = element_blank(),\n    plot.margin = margin(5.5, 28, 5.5, 5.5)\n  )\nprint(p_index)\n\nbase_weights <- appliance_data$p0q0 / sum(appliance_data$p0q0)\ncurrent_weights <- appliance_data$p1q1 / sum(appliance_data$p1q1)\n\nweight_checks <- data.frame(\n  检查项目 = c(\"基期权重和\", \"报告期权重和\", \"所有权重均非负\"),\n  检查结果 = c(\n    sprintf(\"%.6f\", sum(base_weights)),\n    sprintf(\"%.6f\", sum(current_weights)),\n    ifelse(all(c(base_weights, current_weights) >= 0), \"是\", \"否\")\n  )\n)\n\n# 表　家电指数权重检查\nprint(as.data.frame(weight_checks), row.names = FALSE)\n\n# 补充报告期价格并推导基期价格与两期销量\nappliance_data <- appliance_data |>\n  dplyr::mutate(\n    p1 = c(2100, 1530, 3300, 2940),\n    p0 = p1 / I_p,            # 基期价格\n    q0 = p0q0 * 10000 / p0,   # 基期销量\n    q1 = p1q1 * 10000 / p1,   # 报告期销量\n    I_q = q1 / q0             # 个体销量指数\n  )\n\n# 四个可加总价值量（单位：万元）\nsum_p0q0 <- sum(appliance_data$p0q0)\nsum_p1q1 <- sum(appliance_data$p1q1)\nsum_p0q1 <- sum(appliance_data$p0 * appliance_data$q1) / 10000\nsum_p1q0 <- sum(appliance_data$p1 * appliance_data$q0) / 10000\n\n# 两组相互配对的价格指数与数量指数\nsales_index <- sum_p1q1 / sum_p0q0\nlaspeyres_p <- sum_p1q0 / sum_p0q0\npaasche_p <- sum_p1q1 / sum_p0q1\nlaspeyres_q <- sum_p0q1 / sum_p0q0\npaasche_q <- sum_p1q1 / sum_p1q0\n\nverification <- data.frame(\n  恒等关系 = c(\"V = Lq × Pp\", \"V = Pq × Lp\"),\n  `销售额指数 V` = sales_index,\n  `右侧配对乘积` = c(\n    laspeyres_q * paasche_p,\n    paasche_q * laspeyres_p\n  ),\n  check.names = FALSE\n)\nverification$差异 <- verification$`销售额指数 V` - verification$`右侧配对乘积`\n\ndecomposition <- data.frame(\n  分解项目 = c(\"销售额总变动\", \"销售量变动影响（按基期价格）\", \"价格变动影响（按报告期数量）\"),\n  变动额_万元 = c(\n    sum_p1q1 - sum_p0q0,\n    sum_p0q1 - sum_p0q0,\n    sum_p1q1 - sum_p0q1\n  )\n)\n\n# 数值检查：两组相对数恒等式和绝对数分解必须成立\nstopifnot(\n  max(abs(verification$差异)) < 1e-10,\n  abs(sum(decomposition$变动额_万元[-1]) - decomposition$变动额_万元[1]) < 1e-10,\n  abs(weighted_arithmetic - laspeyres_p) < 1e-10,\n  abs(weighted_harmonic - paasche_p) < 1e-10\n)\n\n# 表　家电价格、销售量中间计算结果\nprint(as.data.frame(transmute(appliance_data, 家电类型, 基期价格 = p0, 报告期价格 = p1,\n    基期折算量 = q0, 报告期折算量 = q1, 数量变动比 = I_q)), row.names = FALSE)\n\n# 表　销售额指数的两组精确配对关系\nprint(as.data.frame(verification), row.names = FALSE)\n\n# 表　销售额变动的绝对数分解\nprint(as.data.frame(decomposition), row.names = FALSE)"
   ],
   [
    274,
    452,
    "# 8.4  平均指标指数体系及其因素分析 ----\n# 用工资和人数分离构成与水平影响。\n\n# 8.4.1  平均指标指数体系 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 8.4.2  平均指标变动的因素分析 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 8.4.3  职工平均工资变动的因素分析 ----\n# 表　各类员工工资与人数数据\nprint(as.data.frame(data.frame(员工类型 = c(\"技术岗\", \"行政岗\"), 基期工资 = c(8000,\n    5000), 报告期工资 = c(8500, 5200), 基期人数 = c(100, 50), 报告期人数 = c(120,\n    80), check.names = FALSE)), row.names = FALSE)\n\n# 构建员工工资数据框\nsalary_data <- data.frame(\n  员工类型 = c(\"技术岗\", \"行政岗\"),\n  x0 = c(8000, 5000),    # 基期组平均工资（元）\n  x1 = c(8500, 5200),    # 报告期组平均工资（元）\n  f0 = c(100, 50),       # 基期人数（人）\n  f1 = c(120, 80)        # 报告期人数（人）\n)\n\n# 计算三个平均数及对应指数、变动额\nx0_bar <- with(salary_data, sum(x0 * f0) / sum(f0))\nx1_bar <- with(salary_data, sum(x1 * f1) / sum(f1))\nx0f1_bar <- with(salary_data, sum(x0 * f1) / sum(f1))\nindex_values <- c(\n  x1_bar / x0_bar, x1_bar / x0f1_bar, x0f1_bar / x0_bar\n)\nchange_amounts <- c(\n  x1_bar - x0_bar, x1_bar - x0f1_bar, x0f1_bar - x0_bar\n)\n\nindex_system <- data.frame(\n  指数类型 = c(\"可变构成指数\", \"固定构成指数\", \"结构影响指数\"),\n  指数值 = index_values, 变动额 = change_amounts\n)\n\n# 表　平均指标指数表\nprint(as.data.frame(index_system), row.names = FALSE)\n\n# 按基期为 1 的比值核对乘法关系。\nrelative_verification <- prod(index_system$指数值[2:3])\nabsolute_verification <- sum(index_system$变动额[2:3])\nstopifnot(\n  abs(relative_verification - index_system$指数值[1]) < 1e-10,\n  abs(absolute_verification - index_system$变动额[1]) < 1e-10\n)\n\nverification_result <- data.frame(\n  验证关系 = c(\"相对数对等关系\", \"绝对数对等关系\"),\n  总变动侧 = c(index_system$指数值[1], index_system$变动额[1]),\n  分解侧 = c(relative_verification, absolute_verification)\n)\nverification_result$差异 <- verification_result$总变动侧 - verification_result$分解侧\nverification_result$结论 <- ifelse(abs(verification_result$差异) < 1e-10, \"成立\", \"不成立\")\nstopifnot(all(verification_result$结论 == \"成立\"))\n\n# 表　平均指标指数体系对等关系验证\nprint(as.data.frame(verification_result), row.names = FALSE)\n\n# 图　平均工资指数及变动额分解\n# 绘制指数值对比图，用简短标签突出各指数相对比较基准100的偏离\nindex_plot_data <- index_system |>\n  dplyr::mutate(指数值 = 100 * 指数值) |>\n  mutate(\n    指数类型标签 = factor(\n      c(\n        \"可变构成指数\",\n        \"固定构成指数\",\n        \"结构影响指数\"\n      ),\n      levels = c(\n        \"结构影响指数\",\n        \"固定构成指数\",\n        \"可变构成指数\"\n      )\n    ),\n    影响方向 = factor(\n      ifelse(指数值 >= 100, \"高于基期\", \"低于基期\"),\n      levels = c(\"低于基期\", \"高于基期\")\n    ),\n    标签位置 = 指数值 + ifelse(指数值 >= 100, 0.35, -0.35),\n    标签对齐 = ifelse(指数值 >= 100, 0, 1)\n  )\n\np1 <- ggplot(index_plot_data, aes(x = 指数类型标签, y = 指数值, color = 影响方向)) +\n  geom_hline(\n    yintercept = 100,\n    linetype = \"dashed\",\n    color = nature_colors[8],\n    linewidth = 1\n  ) +\n  geom_segment(\n    aes(xend = 指数类型标签, y = 100, yend = 指数值),\n    linewidth = 2.2,\n    alpha = 0.72,\n    lineend = \"round\"\n  ) +\n  geom_point(size = 2.5) +\n  geom_text(\n    aes(y = 标签位置, label = sprintf(\"%.2f\", 指数值), hjust = 标签对齐),\n    color = \"black\",\n    size = book_text_mm(), family = book_plot_family\n  ) +\n  labs(\n    title = \"平均工资指数体系：指数值对比\",\n    subtitle = \"虚线为无变化基准（100）\",\n    x = NULL,\n    y = \"指数值（比较基准 = 100）\",\n    color = \"影响方向\"\n  ) +\n  scale_color_manual(\n    values = c(\"低于基期\" = book_orange, \"高于基期\" = book_line),\n    guide = \"none\"\n  ) +\n  coord_flip(clip = \"off\") +\n  scale_y_continuous(\n    limits = c(95, 110),\n    breaks = c(95, 100, 105, 110),\n    expand = expansion(mult = c(0.02, 0.04))\n  ) +\n  theme_book() +\n  theme(\n    legend.position = \"none\",\n    axis.text.y = element_text(lineheight = 0.95),\n    axis.title.y = element_blank(),\n    plot.margin = margin(8, 28, 8, 28)\n  )\n# 构建变动额贡献数据框：data.frame()整理数据，ifelse()划分影响类型\ncontribution_data <- data.frame(\n  影响因素 = c(\"组平均工资提升\", \"人员结构变动\"),\n  变动额 = c(index_system$变动额[2], index_system$变动额[3]),\n  影响类型 = ifelse(c(index_system$变动额[2], index_system$变动额[3]) > 0, \"正向影响\", \"负向影响\")\n)\n\ncontribution_data <- contribution_data |>\n  mutate(\n    影响类型 = factor(影响类型, levels = c(\"负向影响\", \"正向影响\")),\n    标签位置 = 变动额 / 2\n  )\n\n# 绘制变动额构成发散条形图：以0为居中基准展示正负贡献\np2 <- ggplot(contribution_data, aes(x = \"\", y = 变动额, fill = 影响类型)) +\n  geom_hline(yintercept = 0, color = \"grey35\", linewidth = 0.6) +\n  geom_col(width = 0.5, position = \"identity\", alpha = 0.9) +\n  geom_text(\n    aes(y = 标签位置, label = paste0(影响因素, \"\\n\", 变动额, \"元\")),\n    color = \"black\",\n    size = book_text_mm(), family = book_plot_family\n  ) +\n  labs(\n    title = \"总平均工资变动额的影响因素构成\",\n    subtitle = paste0(\"总变动额：\", index_system$变动额[1], \"元\"),\n    x = NULL,\n    y = \"变动额（元）\",\n    fill = \"影响类型\"\n  ) +\n  scale_y_continuous(\n    limits = c(-420, 420),\n    breaks = c(-400, -200, 0, 200, 400),\n    expand = expansion(mult = c(0.02, 0.02))\n  ) +\n  scale_fill_book(values = c(\"负向影响\" = book_fills[2], \"正向影响\" = book_fills[1])) +\n  coord_flip(clip = \"off\") +\n  theme_book() +\n  theme(\n    axis.text.y = element_blank(),\n    axis.ticks.y = element_blank(),\n    axis.title.y = element_blank(),\n    panel.grid.major.y = element_blank(),\n    legend.position = \"bottom\",\n    plot.margin = margin(8, 28, 8, 28)\n  )\n# 组合两幅图表：patchwork包的+运算符实现图形整合\nprint(p1 / p2 + plot_layout(heights = c(1, 1)))"
   ],
   [
    453,
    475,
    "# 8.5  多指标综合评价方法 ----\n# 阅读指标方向和权数定义，比较两种评价方法。\n\n# 8.5.1  多指标综合评价的基本步骤 ----\n# 表　发展评价指标体系说明\nprint(as.data.frame(data.frame(指标名称 = c(\"人均 GDP\", \"居民人均可支配收入\",\n    \"城镇就业率\", \"基本养老保险覆盖率\", \"高中阶段毛入学率\", \"每万人医疗机构床位数\"),\n    指标性质 = rep(\"正向\", 6), 单位 = c(\"万元 / 人\", \"元 / 人\", \"%\", \"%\", \"%\",\n        \"张 / 万人\"), 含义 = c(\"人均产出\", \"收入\", \"就业\", \"养老覆盖\", \"教育参与\",\n        \"医疗资源\"))), row.names = FALSE)\n\n# 8.5.2  指标的同向化与标准化 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 8.5.3  指标权重的确定与综合评价 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 8.5.4  主成分分析法 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 8.5.5  熵权法 ----\n# 阅读教材本小节，结合下一段示例理解。"
   ],
   [
    476,
    673,
    "# 8.6  综合案例：地区经济社会发展水平的综合评价 ----\n# 读取地区指标，检查主成分方向、熵权及排名敏感性。\n\n# 8.6.1  评价指标的选取与数据整理 ----\nregional_data <- data.frame(\n  地区 = paste0(\"地区\", LETTERS[1:9]),\n  人均GDP = c(14.6, 13.8, 10.2, 7.6, 7.2, 6.3, 5.8, 5.4, 4.1),\n  人均收入 = c(79610, 77415, 47065, 32914, 31993,\n               28222, 26936, 26226, 23273),\n  城镇就业率 = c(96.5, 95.8, 94.2, 92.0, 91.5, 90.8, 89.5, 88.6, 87.2),\n  养老保险覆盖率 = c(98.2, 97.8, 96.5, 95.0, 94.5,\n                     93.8, 92.5, 91.8, 90.5),\n  高中入学率 = c(99.2, 99.0, 98.5, 97.0, 96.5, 95.8, 94.5, 93.8, 92.5),\n  每万人床位数 = c(68.5, 65.8, 52.3, 48.6, 46.2, 43.5, 41.8, 39.2, 36.5)\n)\n\n# 提取六项评价指标，以地区名称标识各行\nnumeric_data <- regional_data[, -1]\nrownames(numeric_data) <- regional_data$地区\n\n# 表　九个地区经济社会发展主要指标\nprint(as.data.frame(setNames(as.data.frame(regional_data), c(\"地区\", \"人均GDP\", \"人均收入\",\n    \"就业率\", \"养老保险覆盖率\", \"高中入学率\", \"每万人床位数\"))), row.names = FALSE)\n\n# 8.6.2  主成分分析法的应用 ----\npca_result <- prcomp(numeric_data, center = TRUE, scale. = TRUE)\n\neigenvalues <- pca_result$sdev^2                    # 特征值\nvariance_contrib <- eigenvalues / sum(eigenvalues)  # 方差贡献率\ncum_contrib <- cumsum(variance_contrib)             # 累计方差贡献率\n\npca_summary <- data.frame(\n  主成分 = paste0(\"第\", seq_along(eigenvalues), \"主成分\"),\n  特征值 = eigenvalues,\n  方差贡献率 = 100 * variance_contrib,\n  累计方差贡献率 = 100 * cum_contrib\n)\n\n# 表　各主成分的特征值及方差贡献率\nprint(as.data.frame(setNames(as.data.frame(pca_summary), c(\"主成分\", \"特征值\", \"方差贡献率（%）\",\n    \"累计方差贡献率（%）\"))), row.names = FALSE)\n\nloadings <- pca_result$rotation[, 1:2]\nscores <- pca_result$x[, 1:2]\n\n# 按约定统一两个主成分的符号\ndirection <- c(\n  if (loadings[\"人均GDP\", 1] < 0) -1 else 1,\n  if (loadings[\"人均收入\", 2] < 0) -1 else 1\n)\noriented_loadings <- sweep(loadings, 2, direction, \"*\")\noriented_scores <- sweep(scores, 2, direction, \"*\")\n\n# 表　六项评价指标在前两个主成分中的载荷\npca_loadings <- data.frame(\n  指标 = rownames(oriented_loadings),\n  第一主成分 = oriented_loadings[, 1],\n  第二主成分 = oriented_loadings[, 2],\n  row.names = NULL\n)\nprint(as.data.frame(pca_loadings), row.names = FALSE)\n\npca_score <- oriented_scores[, 1]  # 第一主成分得分\npc2 <- oriented_scores[, 2]        # 第二主成分得分\n\n# 8.6.3  熵权法的应用 ----\nentropy_weight <- function(raw_data) {\n  x <- as.matrix(raw_data)\n  n <- nrow(x)\n  stopifnot(n > 1, is.numeric(x), all(is.finite(x)))\n\n  # 对各列正向指标进行极差标准化\n  xmin <- apply(x, 2, min)\n  span <- apply(x, 2, max) - xmin\n  if (any(span == 0)) stop(\"请先处理取值相同的指标列。\")\n  shifted <- sweep(x, 2, xmin, \"-\")\n  range_data <- sweep(shifted, 2, span, \"/\")\n\n  # 计算各地区在每项指标中所占的比重\n  p <- sweep(range_data, 2, colSums(range_data), \"/\")\n\n  # 计算信息熵，比重为 0 的项对求和结果的贡献为 0\n  plogp <- p\n  positive <- p > 0\n  plogp[positive] <- p[positive] * log(p[positive])\n  entropy <- -colSums(plogp) / log(n)\n\n  # 计算差异系数、指标权重和综合得分\n  divergence <- 1 - entropy\n  weights <- divergence / sum(divergence)\n  score <- as.vector(range_data %*% weights)\n\n  list(\n    标准化数据 = range_data,\n    指标熵值 = entropy,\n    差异系数 = divergence,\n    指标权重 = weights,\n    综合得分 = score\n  )\n}\n\nentropy_result <- entropy_weight(numeric_data)\n\n# 表　各项评价指标的信息熵、差异系数及权重\nentropy_weight_table <- data.frame(\n  指标 = names(numeric_data),\n  信息熵 = entropy_result$指标熵值,\n  差异系数 = entropy_result$差异系数,\n  权重 = entropy_result$指标权重,\n  row.names = NULL\n)\nprint(as.data.frame(entropy_weight_table), row.names = FALSE)\n\nrange_data <- entropy_result$标准化数据\ngap_bc <- (range_data[\"地区B\", ] - range_data[\"地区C\", ]) *\n  entropy_result$指标权重\n\nprint(\n  round(gap_bc, 4)        # 各项指标对得分差距的贡献\n)\nprint(\n  round(sum(gap_bc), 4)   # 两地综合得分之差\n)\nprint(\n  round(100 * gap_bc[\"人均收入\"] / sum(gap_bc), 2)  # 收入差异所占百分比\n)\n\n# 8.6.4  两种评价方法的结果比较 ----\nentropy_score <- entropy_result$综合得分\ncomparison_df <- data.frame(\n  地区 = regional_data$地区,\n  第一主成分得分 = pca_score,\n  第二主成分得分 = pc2,\n  主成分法名次 = rank(-pca_score),\n  熵权法得分 = entropy_score,\n  熵权法名次 = rank(-entropy_score),\n  row.names = NULL\n)\n\ncorrelation <- cor(pca_score, entropy_score, method = \"spearman\")\n\n# 表　主成分分析法与熵权法的地区评价结果\nprint(as.data.frame(comparison_df), row.names = FALSE)\n\n# 图　两种评价方法下各地区综合得分的标准分\nlibrary(ggplot2)\ncomparison_long <- data.frame(\n  地区 = regional_data$地区,\n  主成分分析法 = as.numeric(scale(pca_score)),\n  熵权法 = as.numeric(scale(entropy_score))\n) |>\n  pivot_longer(-地区, names_to = \"评价方法\", values_to = \"标准分\")\n\nprint(\n  ggplot(comparison_long, aes(地区, 标准分, fill = 评价方法)) +\n    geom_hline(yintercept = 0, colour = \"grey45\", linewidth = 0.4) +\n    geom_col(position = position_dodge(width = 0.76), width = 0.68) +\n    scale_fill_book(values = c(\"主成分分析法\" = book_fills[1], \"熵权法\" = book_fills[2])) +\n    labs(x = NULL, y = \"综合得分的标准分\", fill = NULL) +\n    theme_book() +\n    theme(legend.position = \"bottom\", panel.grid.major.x = element_blank())\n)\n\nbase_rank <- rank(-entropy_score)        # 原熵权法名次\nequal_score <- rowMeans(range_data)      # 等权法得分\nequal_rank <- rank(-equal_score)\n\n# 每次剔除一项指标，重新计算其余指标的熵权和地区名次\nomitted_ranks <- sapply(seq_len(ncol(numeric_data)), function(j) {\n  reduced_data <- numeric_data[, -j, drop = FALSE]\n  rank(-entropy_weight(reduced_data)$综合得分)\n})\n\n# 计算各方案下九个地区名次变化绝对值的最大值\nrank_changes <- apply(abs(omitted_ranks - base_rank), 2, max)\nsensitivity <- data.frame(\n  比较方案 = c(\"六项指标等权\", paste0(\"剔除\", names(numeric_data))),\n  最大名次变化 = c(max(abs(equal_rank - base_rank)), rank_changes)\n)\nsensitivity\n\n# 逐地区核对标准化矩阵、载荷与得分，检查两种方法的排序\nstopifnot(\n  identical(rownames(oriented_scores), regional_data$地区),\n  isTRUE(all.equal(scale(numeric_data) %*% oriented_loadings, oriented_scores,\n                   check.attributes = FALSE)),\n  all(comparison_df$第一主成分得分 == oriented_scores[, 1]),\n  all(comparison_df$主成分法名次 == rank(-oriented_scores[, 1])),\n  all(comparison_df$熵权法名次 == rank(-entropy_score)),\n  isTRUE(all.equal(sum(gap_bc), entropy_score[2] - entropy_score[3])),\n  all(is.finite(sensitivity$最大名次变化))\n)\n\nweight_check <- data.frame(收入权重 = c(0.5, 0.7)) |>\n  dplyr::mutate(甲得分 = 90 * 收入权重 + 40 * (1 - 收入权重),\n                乙得分 = 60 * 收入权重 + 80 * (1 - 收入权重),\n                排在前面 = ifelse(甲得分 > 乙得分, \"甲\", \"乙\"))\nprint(as.data.frame(weight_check), row.names = FALSE)"
   ]
  ]
 },
 {
  "id": "ch09",
  "title": "数据处理与可视化",
  "sections": [
   "数据的导入与导出",
   "数据质量检查与清洗",
   "数据整理与变换",
   "数据可视化方法",
   "综合案例：混凝土抗压强度数据的处理与可视化分析"
  ],
  "sec": 2,
  "name": "检查数据质量",
  "task": "给出每列的缺失数，再检查完全重复和编号重复能否作相同处理。保留原始记录，写明核查依据。",
  "starter": "quality_raw <- data.frame(\n  batch_id = c(\"B001\", \"B002\", \"B003\", \"B004\", \"B005\", \"B005\",\n               \"B006\", \"B007\", \"B008\", \"B009\", \"B010\", \"B011\"),\n  production_line = c(\"A\", \"A\", \"B\", \"B\", \"C\", \"C\",\n                      \"A\", \"B\", \"C\", \"A\", \"B\", \"C\"),\n  age_days = c(7, 7, 14, 14, 28, 28, 28, 28, 28, 56, 56, 56),\n  water_cement_ratio = c(0.52, 0.50, 0.49, 0.47, 0.45, 0.45,\n                         0.44, 0.43, 0.42, 0.41, 0.40, 0.39),\n  compressive_strength_mpa = c(28.5, NA, 34.2, 35.6, 42.1, 42.1,\n                               44.8, 2.5, 46.2, 49.5, 50.2, NA),\n  surface_defects = c(3, 2, NA, 1, 0, 0, 1, 5, 0, 1, 0, 1)\n)\n\nx <- quality_raw\nprint(names(x))\nprint(colSums(is.na(x)))\n# TODO 比较 duplicated(x) 与只按标识列 batch_id 检查的结果。",
  "packages": [
   "dplyr",
   "ggplot2",
   "readr",
   "readxl",
   "scales",
   "showtext",
   "tibble",
   "tidyr"
  ],
  "question": "缺少实测值的批次应否计入合格率分母？",
  "data": "data/工程质量数据.csv、data/Concrete_Data.xls 及脚本内的质量检测记录",
  "setup": "# 运行准备 ----\nrequired_packages <- c(\"readr\", \"readxl\", \"dplyr\", \"tidyr\", \"tibble\", \"ggplot2\", \"scales\", \"showtext\")\nmissing_packages <- required_packages[\n  !vapply(required_packages, requireNamespace, logical(1), quietly = TRUE)\n]\nif (length(missing_packages) > 0) {\n  stop(\"请先安装以下 R 包：\", paste(missing_packages, collapse = \", \"))\n}\n\nsource(\"setup.R\")\nlibrary(readr)\nlibrary(readxl)\nlibrary(dplyr)\nlibrary(tidyr)\nlibrary(tibble)\nlibrary(ggplot2)\n\n# 图　数据处理与可视化的学习与判断路径\n# 章首插图见教材。",
  "snippets": [
   [
    28,
    115,
    "# 9.1  数据的导入与导出 ----\n# 分别读入 CSV 和 Excel，核对字段与类型。\n\n# 9.1.1  数据的基本结构与组织形式 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 9.1.2  文本文件的导入 ----\n\nquality_column_spec <- readr::cols(\n  批次 = readr::col_integer(), 抗压强度 = readr::col_double(),\n  合格 = readr::col_logical()\n)\nquality_csv_raw <- readr::read_csv(\n  \"data/工程质量数据.csv\", col_types = quality_column_spec,\n  show_col_types = FALSE\n)\nreadr::stop_for_problems(quality_csv_raw)\nstopifnot(identical(names(quality_csv_raw), c(\"批次\", \"抗压强度\", \"合格\")))\nquality_csv <- quality_csv_raw |>\n  dplyr::transmute(batch_id = 批次, compressive_strength_mpa = 抗压强度,\n                   passed = 合格)\nstopifnot(\n  identical(names(quality_csv),\n            c(\"batch_id\", \"compressive_strength_mpa\", \"passed\")),\n  nrow(quality_csv) == 5L\n)\n\n# 表　通过显式字段类型读入的 CSV 教学数据（强度：MPa）\n\nquality_csv_display <- quality_csv |>\n  rename(\n    批次 = batch_id,\n    抗压强度 = compressive_strength_mpa,\n    教学合格标记 = passed\n  )\n\nprint(as.data.frame(quality_csv_display), row.names = FALSE)\n\n# 9.1.3  Excel 文件的导入 ----\n\nconcrete_source_names <- c(\n  \"Cement\", \"Blast Furnace\", \"Fly Ash\", \"Water\", \"Superplasticizer\",\n  \"Coarse Aggregate\", \"Fine Aggregate\", \"Age\", \"Concrete compressive strength\"\n)\nconcrete_raw <- readxl::read_excel(\n  \"data/Concrete_Data.xls\", sheet = \"Sheet1\", col_types = rep(\"numeric\", 9)\n)\nstopifnot(identical(names(concrete_raw), concrete_source_names))\nconcrete_data <- concrete_raw |>\n  dplyr::transmute(\n    cement_kg_m3 = Cement,\n    blast_furnace_slag_kg_m3 = `Blast Furnace`,\n    fly_ash_kg_m3 = `Fly Ash`, water_kg_m3 = Water,\n    superplasticizer_kg_m3 = Superplasticizer,\n    coarse_aggregate_kg_m3 = `Coarse Aggregate`,\n    fine_aggregate_kg_m3 = `Fine Aggregate`, age_days = Age,\n    compressive_strength_mpa = `Concrete compressive strength`\n  )\nstopifnot(nrow(concrete_data) == 1030L, ncol(concrete_data) == 9L,\n          !anyNA(concrete_data), all(concrete_data$cement_kg_m3 > 0))\n\n# 表　UCI 混凝土抗压强度数据的前 6 行（配比单位为 kg/m³，龄期单位为天，强度单位为 MPa）\n\nconcrete_preview <- concrete_data |>\n  slice_head(n = 6) |>\n  rename(\n    水泥 = cement_kg_m3,\n    高炉矿渣 = blast_furnace_slag_kg_m3,\n    粉煤灰 = fly_ash_kg_m3,\n    水 = water_kg_m3,\n    减水剂 = superplasticizer_kg_m3,\n    粗骨料 = coarse_aggregate_kg_m3,\n    细骨料 = fine_aggregate_kg_m3,\n    龄期 = age_days,\n    抗压强度 = compressive_strength_mpa\n  )\n\nprint(as.data.frame(concrete_preview), row.names = FALSE)\n\n# 9.1.4  其他格式数据的导入与数据导出 ----\n# 选读。下列两份外部文件仅作语法示例，练习包未提供。\n# survey_data <- haven::read_sav(\"data/survey.sav\")\n# stata_data <- haven::read_dta(\"data/panel.dta\")\n\n# 选做。另存整理后的副本，保持原始文件不变。\n# dir.create(\"outputs/derived\", recursive = TRUE, showWarnings = FALSE)\n# readr::write_csv(quality_csv, \"outputs/derived/quality_csv.csv\")"
   ],
   [
    116,
    374,
    "# 9.2  数据质量检查与清洗 ----\n# 辨认重复、缺失和可疑值，保留实测列。\n\n# 9.2.1  数据质量的检查 ----\n\nquality_raw <- tibble::tibble(\n  batch_id = c(\"B001\", \"B002\", \"B003\", \"B004\", \"B005\", \"B005\",\n               \"B006\", \"B007\", \"B008\", \"B009\", \"B010\", \"B011\"),\n  production_line = c(\"A\", \"A\", \"B\", \"B\", \"C\", \"C\",\n                      \"A\", \"B\", \"C\", \"A\", \"B\", \"C\"),\n  age_days = c(7, 7, 14, 14, 28, 28, 28, 28, 28, 56, 56, 56),\n  water_cement_ratio = c(0.52, 0.50, 0.49, 0.47, 0.45, 0.45,\n                         0.44, 0.43, 0.42, 0.41, 0.40, 0.39),\n  compressive_strength_mpa = c(28.5, NA, 34.2, 35.6, 42.1, 42.1,\n                               44.8, 2.5, 46.2, 49.5, 50.2, NA),\n  surface_defects = c(3, 2, NA, 1, 0, 0, 1, 5, 0, 1, 0, 1)\n)\n\n# 表　教学构造的原始质量检测数据（龄期：天；强度：MPa）\n\nquality_raw_display <- quality_raw |>\n  rename(\n    批次 = batch_id,\n    生产线 = production_line,\n    龄期 = age_days,\n    水灰比 = water_cement_ratio,\n    抗压强度 = compressive_strength_mpa,\n    缺陷数 = surface_defects\n  )\n\nprint(as.data.frame(quality_raw_display), row.names = FALSE)\n\n# 9.2.2  缺失值的识别与处理 ----\n\nquality_variable_labels <- c(\n  batch_id = \"批次\", production_line = \"生产线\", age_days = \"龄期（天）\",\n  water_cement_ratio = \"水灰比\", compressive_strength_mpa = \"抗压强度（MPa）\",\n  surface_defects = \"表面缺陷数\"\n)\nmissing_summary <- quality_raw |>\n  summarise(across(everything(), list(\n    missing_count = ~sum(is.na(.x)), missing_rate = ~mean(is.na(.x))\n  ))) |>\n  pivot_longer(\n    cols = everything(), names_to = c(\"variable\", \".value\"),\n    names_pattern = \"(.+)_(missing_count|missing_rate)\"\n  ) |>\n  mutate(variable = unname(quality_variable_labels[variable]),\n         missing_rate = scales::percent(missing_rate, accuracy = 0.1)) |>\n  rename(变量 = variable, 缺失数量 = missing_count, 缺失比例 = missing_rate)\n\n# 表　教学构造数据各变量的缺失数量与比例\n\nprint(as.data.frame(missing_summary), row.names = FALSE)\n\n# 9.2.3  重复记录的识别与处理 ----\n\nduplicate_key_rows <- quality_raw |>\n  group_by(batch_id) |>\n  filter(n() > 1) |>\n  ungroup()\nstopifnot(nrow(duplicate_key_rows) == 2L,\n          unique(duplicate_key_rows$batch_id) == \"B005\")\n\n# 表　按教学主键识别的重复录入（龄期：天；强度：MPa）\n\nduplicate_key_display <- duplicate_key_rows |>\n  rename(\n    批次 = batch_id,\n    生产线 = production_line,\n    龄期 = age_days,\n    水灰比 = water_cement_ratio,\n    抗压强度 = compressive_strength_mpa,\n    缺陷数 = surface_defects\n  )\n\nprint(as.data.frame(duplicate_key_display), row.names = FALSE)\n\n# 本例已确认完全相同的两条 B005 记录来自同一次检测\nquality_distinct <- quality_raw |>\n  distinct()\n\n# 检查批次编号是否有缺失或重复\nstopifnot(\n  !anyNA(quality_distinct$batch_id),\n  anyDuplicated(quality_distinct$batch_id) == 0L\n)\n\nquality_prepared <- quality_distinct |>\n  group_by(age_days) |>\n  mutate(\n    # 标记原始数据中的缺失值\n    strength_was_missing = is.na(compressive_strength_mpa),\n    defects_were_missing = is.na(surface_defects),\n\n    # 仅用同龄期的实测值计算中位数\n    group_median_mpa = if (all(strength_was_missing)) {\n      NA_real_\n    } else {\n      median(compressive_strength_mpa, na.rm = TRUE)\n    },\n\n    # 保留原始强度，另建分析用强度变量\n    strength_for_analysis_mpa = coalesce(\n      compressive_strength_mpa, group_median_mpa\n    ),\n    strength_was_imputed = strength_was_missing &\n      !is.na(strength_for_analysis_mpa)\n  ) |>\n  ungroup() |>\n  select(-group_median_mpa)\n\n# 以下是当前教学数据的数值基准，不是其他数据必须满足的规则。\nstopifnot(\n  nrow(quality_distinct) == 11L,\n  nrow(quality_prepared) == nrow(quality_distinct),\n  identical(quality_prepared$compressive_strength_mpa,\n            quality_distinct$compressive_strength_mpa),\n  sum(quality_prepared$strength_was_imputed) == 2L,\n  sum(quality_prepared$defects_were_missing) == 1L\n)\n\n# 表　抗压强度缺失值的分组填补结果\n\nquality_prepared_display <- quality_prepared |>\n  filter(strength_was_missing) |>\n  transmute(\n    批次 = batch_id,\n    龄期 = age_days,\n    实测强度 = compressive_strength_mpa,\n    分析用强度 = strength_for_analysis_mpa,\n    是否填补 = if_else(strength_was_imputed, \"是\", \"否\")\n  )\nprint(as.data.frame(setNames(as.data.frame(quality_prepared_display), c(\"批次\", \"龄期（天）\",\n    \"实测强度（MPa）\", \"分析用强度（MPa）\", \"是否填补\"))), row.names = FALSE)\n\n# 9.2.4  异常值的识别与处理 ----\n\n# 提取非缺失的抗压强度实测值\nstrength <- quality_prepared$compressive_strength_mpa\nobserved <- strength[!is.na(strength)]\n\n# 计算四分位数及异常值的判别界限\nq <- if (length(observed) >= 4L) {\n  quantile(observed, c(0.25, 0.75), type = 7, names = FALSE)\n} else {\n  c(NA_real_, NA_real_)\n}\niqr <- q[2] - q[1]\nlower_fence <- q[1] - 1.5 * iqr\nupper_fence <- q[2] + 1.5 * iqr\n\n# 标记需要核查的实测值\nquality_checked <- quality_prepared |>\n  mutate(\n    strength_available = !is.na(compressive_strength_mpa),\n    outlier_assessed = strength_available & !is.na(iqr),\n    potential_outlier = if_else(\n      outlier_assessed,\n      compressive_strength_mpa < lower_fence |\n        compressive_strength_mpa > upper_fence,\n      NA\n    )\n  )\n\noutlier_rows <- quality_checked |>\n  filter(potential_outlier)\n\nstopifnot(\n  length(observed) == 9L,\n  isTRUE(all.equal(c(lower_fence, upper_fence), c(16.20, 64.20))),\n  nrow(quality_checked) == nrow(quality_prepared),\n  all(is.na(quality_checked$potential_outlier[!quality_checked$outlier_assessed])),\n  nrow(outlier_rows) == 1L, outlier_rows$batch_id == \"B007\"\n)\n\n# 表　四分位距规则标记的待核查观测（龄期：天；强度及界限：MPa）\n\noutlier_display <- outlier_rows |>\n  transmute(\n    批次 = batch_id,\n    生产线 = production_line,\n    龄期 = age_days,\n    实测强度 = compressive_strength_mpa,\n    下界 = lower_fence,\n    上界 = upper_fence,\n    核查状态 = \"待核查\"\n  )\n\nprint(as.data.frame(outlier_display), row.names = FALSE)\n\n# 图　混凝土抗压强度实测值的箱线图\n\nif (length(observed) >= 4L) {\n  ggplot(\n    filter(quality_checked, strength_available),\n    aes(x = \"全部批次\", y = compressive_strength_mpa)\n  ) +\n    geom_boxplot(width = 0.32, fill = book_pale, colour = book_ink, outlier.shape = NA) +\n    geom_point(aes(shape = potential_outlier, colour = potential_outlier), size = 2.6) +\n    geom_text(\n      data = outlier_rows, aes(label = batch_id),\n      nudge_x = 0.10, hjust = 0, size = book_text_mm(), family = book_plot_family\n    ) +\n    scale_color_book(values = c(\"FALSE\" = book_line, \"TRUE\" = book_orange),\n                     guide = \"none\") +\n    scale_shape_manual(values = c(\"FALSE\" = 16, \"TRUE\" = 17),\n                       guide = \"none\") +\n    labs(x = NULL, y = \"抗压强度（MPa）\") +\n    theme_book()\n} else {\n  ggplot() +\n    annotate(\"text\", family = book_plot_family, size = book_text_mm(), x = 0, y = 0, label = \"实测值不足，暂不绘制箱线图\") +\n    theme_void()\n}\n\nprint(\n  mean(observed)  # 全部实测值的均值\n)\nprint(\n  quality_checked |>\n    filter(batch_id != \"B007\", strength_available) |>\n    summarise(mean_strength = mean(compressive_strength_mpa))\n)\n\n# 仅依据实际检测记录判断是否符合教学条件\nquality_checked <- quality_checked |>\n  mutate(\n    teaching_pass = case_when(\n      strength_was_missing | defects_were_missing ~ NA,\n      compressive_strength_mpa >= 30 & surface_defects <= 3 ~ TRUE,\n      TRUE ~ FALSE\n    )\n  )\n\nstopifnot(setequal(\n  quality_checked$batch_id[is.na(quality_checked$teaching_pass)],\n  c(\"B002\", \"B003\", \"B011\")\n))\n\n# 表　各批次抗压强度的处理记录及按教学条件判定的结果\n\nquality_flag_display <- quality_checked |>\n  transmute(\n    批次 = batch_id,\n    实测强度 = compressive_strength_mpa,\n    分析用强度 = strength_for_analysis_mpa,\n    是否填补 = if_else(strength_was_imputed, \"是\", \"否\"),\n    缺陷数 = surface_defects,\n    异常标记 = if_else(potential_outlier, \"待核查\", \"未标记\",\n                       missing = \"未判断\"),\n    判定结果 = case_when(\n      is.na(teaching_pass) ~ \"未知\",\n      teaching_pass ~ \"合格\",\n      TRUE ~ \"不合格\"\n    )\n  )\nprint(as.data.frame(quality_flag_display), row.names = FALSE)"
   ],
   [
    375,
    575,
    "# 9.3  数据整理与变换 ----\n# 沿用 quality_checked，检查分组分母、宽长转换和连接键。\n\n# 9.3.1  数据的筛选与排序 ----\n\nquality_selected <- quality_checked |>\n  filter(age_days >= 28) |>\n  select(\n    batch_id, production_line, age_days, water_cement_ratio,\n    compressive_strength_mpa, surface_defects,\n    potential_outlier, teaching_pass\n  ) |>\n  arrange(desc(compressive_strength_mpa))\n\n# 9.3.2  变量的创建与转换 ----\n\nquality_ranked <- quality_selected |>\n  mutate(\n    # 按检测资料的完整性、核查标记和实测结果分类\n    teaching_quality_band = case_when(\n      is.na(teaching_pass) | is.na(potential_outlier) ~ \"资料不足\",\n      potential_outlier | !teaching_pass ~ \"需复检\",\n      compressive_strength_mpa >= 45 & surface_defects <= 1 ~ \"优\",\n      TRUE ~ \"一般合格\"\n    ),\n\n    # 指定各类别在表格和图形中的显示顺序\n    teaching_quality_band = factor(\n      teaching_quality_band,\n      levels = c(\"优\", \"一般合格\", \"需复检\", \"资料不足\")\n    )\n  )\n\n# 表　龄期在 28 天及以上的批次及其分类结果\n\nquality_ranked_display <- quality_ranked |>\n  transmute(\n    批次 = batch_id, 生产线 = production_line,\n    龄期 = age_days, 水灰比 = water_cement_ratio,\n    实测强度 = compressive_strength_mpa,\n    缺陷数 = surface_defects, 类别 = teaching_quality_band\n  )\n\nprint(as.data.frame(setNames(as.data.frame(quality_ranked_display), c(\"批次\", \"生产线\",\n    \"龄期（天）\", \"水灰比\", \"实测强度（MPa）\", \"缺陷数\", \"类别\"))), row.names = FALSE)\n\n# 9.3.3  数据的分组与汇总 ----\n\nline_summary <- quality_checked |>\n  group_by(production_line) |>\n  summarise(\n    # 分别统计总批次数、强度实测数和填补数\n    total_batches = n(),\n    strength_available_n = sum(!is.na(compressive_strength_mpa)),\n    imputed_strengths = sum(strength_was_imputed),\n\n    # 仅使用实测强度计算均值和样本标准差\n    mean_strength_mpa = if (strength_available_n > 0L) {\n      mean(compressive_strength_mpa, na.rm = TRUE)\n    } else NA_real_,\n    sd_strength_mpa = if (strength_available_n > 1L) {\n      sd(compressive_strength_mpa, na.rm = TRUE)\n    } else NA_real_,\n\n    # 按合格状态已知的批次数计算合格率\n    pass_status_observed = sum(!is.na(teaching_pass)),\n    passed_n = sum(teaching_pass, na.rm = TRUE),\n    teaching_pass_rate = if (pass_status_observed > 0L) {\n      passed_n / pass_status_observed\n    } else NA_real_,\n    .groups = \"drop\"\n  )\n\n# 表　各生产线的抗压强度及批次合格率\n\nline_summary_display <- line_summary |>\n  transmute(\n    生产线 = production_line,\n    总批次 = total_batches,\n    实测数 = strength_available_n,\n    填补数 = imputed_strengths,\n    均值 = mean_strength_mpa,\n    标准差 = sd_strength_mpa,\n    可判定数 = pass_status_observed,\n    合格数 = passed_n,\n    合格率 = scales::percent(teaching_pass_rate, accuracy = 0.1)\n  )\n\nprint(as.data.frame(line_summary_display), row.names = FALSE)\n\n# 9.3.4  数据的长宽格式转换 ----\n\n# 选取批次编号、生产线及三项原始检测指标\nquality_wide <- quality_checked |>\n  select(batch_id, production_line, compressive_strength_mpa,\n         water_cement_ratio, surface_defects)\n\n# 将三列指标的列名和取值分别存入两列\nquality_long <- quality_wide |>\n  pivot_longer(\n    cols = c(compressive_strength_mpa, water_cement_ratio,\n             surface_defects),\n    names_to = \"metric\",\n    values_to = \"value\",\n    values_drop_na = FALSE\n  )\n\n# 表　长格式的混凝土质量检测数据（前 6 行）\n\nquality_long_display <- quality_long |>\n  slice_head(n = 6) |>\n  transmute(\n    批次 = batch_id, 生产线 = production_line,\n    指标 = recode(\n      metric,\n      compressive_strength_mpa = \"实测抗压强度（MPa）\",\n      water_cement_ratio = \"水灰比\",\n      surface_defects = \"表面缺陷数\"\n    ),\n    数值 = value\n  )\n\nprint(as.data.frame(quality_long_display), row.names = FALSE)\n\n# 检查批次编号与指标名称的组合是否唯一\nstopifnot(!anyDuplicated(quality_long[c(\"batch_id\", \"metric\")]))\n\nquality_restored <- quality_long |>\n  pivot_wider(\n    id_cols = c(batch_id, production_line),\n    names_from = metric,\n    values_from = value\n  )\n\n# 核对还原后的数据与原宽表是否一致\nstopifnot(isTRUE(all.equal(quality_restored, quality_wide)))\n\nline_strength_wide <- quality_checked |>\n  group_by(production_line, age_days) |>\n  summarise(\n    mean_strength_mpa = if (all(is.na(compressive_strength_mpa))) {\n      NA_real_\n    } else {\n      mean(compressive_strength_mpa, na.rm = TRUE)\n    },\n    .groups = \"drop\"\n  ) |>\n  pivot_wider(\n    id_cols = age_days,\n    names_from = production_line,\n    values_from = mean_strength_mpa,\n    names_prefix = \"生产线\"\n  ) |>\n  arrange(age_days)\n\n# 表　不同龄期各生产线的平均实测抗压强度（单位为 MPa）\n\nprint(as.data.frame(rename(line_strength_wide, `龄期（天）` = age_days)), row.names = FALSE)\n\n# 9.3.5  数据表的合并 ----\n\n# 建立生产线信息表\nline_info <- tibble::tibble(\n  production_line = c(\"A\", \"B\", \"C\"),\n  workshop = c(\"一车间\", \"二车间\", \"三车间\"),\n  equipment_model = c(\"M-100\", \"M-200\", \"M-300\")\n)\n\n# 检查生产线信息表中的连接键\nstopifnot(\n  !anyNA(line_info$production_line),\n  !anyDuplicated(line_info$production_line)\n)\n\n# 以检测表为左表，按生产线编号补充车间和设备信息\nquality_joined <- quality_checked |>\n  left_join(\n    line_info,\n    by = \"production_line\",\n    relationship = \"many-to-one\"\n  )\n\n# 检查连接后的记录数及未匹配的批次\nunmatched <- anti_join(quality_checked, line_info, by = \"production_line\")\nstopifnot(\n  nrow(quality_joined) == nrow(quality_checked),\n  nrow(unmatched) == 0L\n)\n\n# 表　补充车间和设备信息后的批次检测记录\n\nquality_joined_display <- quality_joined |>\n  transmute(\n    批次 = batch_id, 生产线 = production_line,\n    车间 = workshop, 设备型号 = equipment_model,\n    龄期 = age_days, 实测强度 = compressive_strength_mpa\n  )\n\nprint(as.data.frame(setNames(as.data.frame(quality_joined_display), c(\"批次\", \"生产线\",\n    \"车间\", \"设备型号\", \"龄期（天）\", \"实测强度（MPa）\"))), row.names = FALSE)"
   ],
   [
    576,
    767,
    "# 9.4  数据可视化方法 ----\n# 沿用前面各节的数据，对照分组图、分面与相关热图。\n\n# 9.4.1  数据可视化的基本原则 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 9.4.2  ggplot2 的绘图原理与基本语法 ----\n\np_pass <- ggplot(\n  data = line_summary,\n  mapping = aes(x = production_line, y = teaching_pass_rate)\n) +\n  geom_col(width = 0.6, fill = book_blue)\n\n# 图　各生产线的批次合格率\n\nprint(\n  p_pass +\n    geom_text(\n      aes(label = paste0(passed_n, \"/\", pass_status_observed)),\n      vjust = -0.5, size = book_text_mm(), family = book_plot_family\n    ) +\n    scale_y_continuous(\n      breaks = seq(0, 1, by = 0.25),\n      labels = scales::label_percent(),\n      expand = expansion(mult = c(0, 0.12))\n    ) +\n    labs(x = \"生产线\", y = \"合格率\",\n         caption = \"条形上方的数字为合格批次数与可判定批次数之比\") +\n    theme_book()\n)\n\n# 9.4.3  数据分布的可视化 ----\n\nage_group_levels <- c(\"7 天及以下\", \"8—28 天\", \"超过 28 天\")\nconcrete_analysis <- concrete_data |>\n  mutate(\n    age_group = case_when(age_days <= 7 ~ \"7 天及以下\",\n                          age_days <= 28 ~ \"8—28 天\",\n                          TRUE ~ \"超过 28 天\"),\n    age_group = factor(age_group, levels = age_group_levels),\n    water_cement_ratio = water_kg_m3 / cement_kg_m3,\n    binder_content_kg_m3 = cement_kg_m3 +\n      blast_furnace_slag_kg_m3 + fly_ash_kg_m3\n  )\nstopifnot(all(!is.na(concrete_analysis$age_group)),\n          all(is.finite(concrete_analysis$water_cement_ratio)),\n          sum(duplicated(concrete_data)) == 25L)\n\n# 图　UCI 混凝土抗压强度的分布\n\nprint(\n  ggplot(concrete_analysis, aes(x = compressive_strength_mpa)) +\n    geom_histogram(bins = 30, fill = book_blue, color = \"white\") +\n    labs(x = \"抗压强度（MPa）\", y = \"观测数\") +\n    theme_book()\n)\n\n# 图　不同龄期组混凝土抗压强度的核密度估计\n\nprint(\n  ggplot(concrete_analysis,\n         aes(x = compressive_strength_mpa, fill = age_group)) +\n    geom_density(aes(colour = age_group), alpha = 0.35, adjust = 1) +\n    facet_wrap(~ age_group, nrow = 1) +\n    scale_color_book(values = setNames(nature_colors[1:3], age_group_levels), guide = \"none\") +\n    scale_fill_book(values = setNames(book_fills[1:3], age_group_levels), guide = \"none\") +\n    labs(x = \"抗压强度（MPa）\", y = \"估计密度\") +\n    theme_book()\n)\n\n# 9.4.4  组间差异的可视化 ----\n# 图　不同龄期组混凝土抗压强度的箱线图\n\nprint(\n  ggplot(concrete_analysis,\n         aes(x = age_group, y = compressive_strength_mpa, fill = age_group)) +\n    geom_boxplot(colour = book_ink, width = 0.58, alpha = 0.72, outlier.alpha = 0.55) +\n    scale_fill_book(values = setNames(book_fills[1:3], age_group_levels), guide = \"none\") +\n    labs(x = \"龄期组\", y = \"抗压强度（MPa）\") +\n    theme_book()\n)\n\n# 图　各生产线龄期在 28 天及以上的批次数及其构成\n\nprint(\n  ggplot(quality_ranked,\n         aes(x = production_line, fill = teaching_quality_band)) +\n    geom_bar(color = book_ink, width = 0.64) +\n    scale_fill_book(drop = FALSE, guide = guide_legend(nrow = 2, byrow = TRUE)) +\n    scale_y_continuous(breaks = 0:3) +\n    labs(x = \"生产线\", y = \"批次数\", fill = \"批次类别\") +\n    theme_book()\n)\n\n# 9.4.5  变量关系的可视化 ----\n# 图　水灰比、龄期组与混凝土抗压强度的关系\n\nprint(\n  ggplot(concrete_analysis,\n         aes(x = water_cement_ratio, y = compressive_strength_mpa,\n             color = age_group)) +\n    geom_point(aes(shape = age_group), size = 1.6, alpha = 0.62) +\n    geom_smooth(aes(linetype = age_group), method = \"loess\", formula = y ~ x, se = FALSE, span = 0.9) +\n    scale_color_book(values = setNames(nature_colors[1:3], age_group_levels)) +\n    labs(x = \"水灰比（水 kg/m³ ÷ 水泥 kg/m³）\",\n         y = \"抗压强度（MPa）\", color = \"龄期组\",\n         shape = \"龄期组\", linetype = \"龄期组\") +\n    theme_book()\n)\n\ncor_variables <- concrete_data\ncor_matrix <- cor(cor_variables, method = \"pearson\")\n\n# 图　UCI 混凝土变量的皮尔逊相关系数下三角热图\n\ncor_variables <- concrete_analysis |>\n  select(\n    cement_kg_m3,\n    blast_furnace_slag_kg_m3,\n    fly_ash_kg_m3,\n    water_kg_m3,\n    superplasticizer_kg_m3,\n    coarse_aggregate_kg_m3,\n    fine_aggregate_kg_m3,\n    age_days,\n    compressive_strength_mpa\n  )\n\ncor_labels <- c(\n  cement_kg_m3 = \"水泥\",\n  blast_furnace_slag_kg_m3 = \"矿渣\",\n  fly_ash_kg_m3 = \"粉煤灰\",\n  water_kg_m3 = \"水\",\n  superplasticizer_kg_m3 = \"减水剂\",\n  coarse_aggregate_kg_m3 = \"粗骨料\",\n  fine_aggregate_kg_m3 = \"细骨料\",\n  age_days = \"龄期\",\n  compressive_strength_mpa = \"抗压强度\"\n)\n\ncor_matrix <- cor(cor_variables)\ncor_long <- as.data.frame(as.table(cor_matrix)) |>\n  transmute(\n    variable_y = as.character(Var1),\n    variable_x = as.character(Var2),\n    correlation = Freq,\n    row_index = match(variable_y, names(cor_variables)),\n    column_index = match(variable_x, names(cor_variables))\n  ) |>\n  filter(row_index >= column_index) |>\n  mutate(\n    variable_y = factor(\n      unname(cor_labels[variable_y]),\n      levels = unname(cor_labels)\n    ),\n    variable_x = factor(\n      unname(cor_labels[variable_x]),\n      levels = unname(cor_labels)\n    )\n  )\n\nprint(\n  ggplot(\n    cor_long,\n    aes(x = variable_x, y = variable_y, fill = correlation)\n  ) +\n    geom_tile(color = \"white\", linewidth = 0.45) +\n    geom_text(aes(label = sprintf(\"%.2f\", correlation),\n                  colour = I(ifelse(abs(correlation) > 0.74, \"white\", book_ink))),\n              size = book_text_mm(), family = book_plot_family) +\n    scale_fill_gradient2(\n      low = book_orange,\n      mid = \"white\",\n      high = book_line,\n      midpoint = 0,\n      limits = c(-1, 1),\n      name = \"相关系数\"\n    ) +\n    labs(\n      x = NULL,\n      y = NULL,\n      caption = \"配比变量单位为 kg/m³；龄期为天；抗压强度为 MPa\"\n    ) +\n    theme_book(horizontal_grid = FALSE) +\n    theme(axis.text.x = element_text(angle = 45, hjust = 1))\n)\n\n# 9.4.6  图形的调整与保存 ----\n\n# 已有散点图的独立保存方法见教材 9.4.6，先指定输出文件名再导出。"
   ],
   [
    768,
    837,
    "# 9.5  综合案例：混凝土抗压强度数据的处理与可视化分析 ----\n# 沿用 concrete_analysis，按龄期汇总并检查材料配比与强度的关系。\n\n# 9.5.1  研究问题与数据来源 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 9.5.2  数据质量检查与整理 ----\n\ncase_data <- concrete_analysis |>\n  select(age_days, age_group, water_cement_ratio,\n         binder_content_kg_m3, compressive_strength_mpa)\nstopifnot(nrow(case_data) == 1030L, !anyNA(case_data))\n\n# 9.5.3  不同龄期混凝土抗压强度的比较 ----\n# 表　各龄期组的描述统计（强度均值、标准差、中位数：MPa；胶凝材料均值：kg/m³；水灰比为组均值）\n\ncase_summary <- case_data |>\n  group_by(age_group) |>\n  summarise(\n    sample_size = n(),\n    mean_strength_mpa = mean(compressive_strength_mpa),\n    sd_strength_mpa = sd(compressive_strength_mpa),\n    median_strength_mpa = median(compressive_strength_mpa),\n    mean_water_cement_ratio = mean(water_cement_ratio),\n    mean_binder_kg_m3 = mean(binder_content_kg_m3),\n    .groups = \"drop\"\n  ) |>\n  rename(\n    龄期组 = age_group,\n    样本量 = sample_size,\n    `平均强度（MPa）` = mean_strength_mpa,\n    `强度标准差（MPa）` = sd_strength_mpa,\n    `强度中位数（MPa）` = median_strength_mpa,\n    平均水灰比 = mean_water_cement_ratio,\n    `平均胶凝材料（kg/m³）` = mean_binder_kg_m3\n  )\n\ncase_summary_display <- case_summary\nnames(case_summary_display) <- c(\"龄期组\", \"样本量\", \"均值\", \"标准差\",\n                                 \"中位数\", \"水灰比\", \"胶凝材料\")\nprint(as.data.frame(case_summary_display), row.names = FALSE)\n\n# 9.5.4  材料配比与抗压强度的关系分析 ----\n# 图　水灰比和胶凝材料用量分别与抗压强度的关系\n\ncase_relation_data <- bind_rows(\n  case_data |>\n    transmute(relation = \"水灰比\", predictor_value = water_cement_ratio,\n              compressive_strength_mpa, age_group),\n  case_data |>\n    transmute(relation = \"胶凝材料用量（kg/m³）\",\n              predictor_value = binder_content_kg_m3,\n              compressive_strength_mpa, age_group)\n)\nprint(\n  ggplot(case_relation_data,\n         aes(x = predictor_value, y = compressive_strength_mpa,\n             color = age_group)) +\n    geom_point(aes(shape = age_group), size = 1.6, alpha = 0.58) +\n    geom_smooth(aes(group = relation), method = \"loess\", formula = y ~ x,\n                se = FALSE, color = \"black\", span = 0.9) +\n    facet_wrap(~ relation, scales = \"free_x\", nrow = 1) +\n    scale_color_book(values = setNames(nature_colors[1:3], age_group_levels)) +\n    labs(x = \"横轴变量取值（见分面标题）\",\n         y = \"抗压强度（MPa）\", color = \"龄期组\", shape = \"龄期组\",\n         caption = \"黑线概括各面板全部观测，不作范围外预测\") +\n    theme_book()\n)\n\n# 9.5.5  分析结果及其解释 ----"
   ]
  ]
 },
 {
  "id": "ch10",
  "title": "R 语言编程进阶",
  "sections": [
   "R 语言的对象与自定义函数",
   "程序控制与重复计算",
   "程序调试与错误处理",
   "蒙特卡洛模拟与自助法",
   "综合案例：汽车燃油效率的分组回归分析"
  ],
  "sec": 1,
  "name": "辨别提取方式",
  "task": "分别用单中括号和双中括号提取合格状态。写一个函数返回有效批次数与合格率，另试全部缺失的输入。",
  "starter": "quality_b <- data.frame(batch_id = c(\"B003\",\"B004\",\"B007\",\"B010\"), passed = c(NA,TRUE,FALSE,TRUE))\nstr(quality_b[\"passed\"])\nstr(quality_b[[\"passed\"]])\n# TODO 明确分母，先检查有效批次数是否为零。",
  "packages": [
   "broom",
   "dplyr",
   "ggplot2",
   "purrr",
   "scales",
   "showtext",
   "tibble",
   "tidyr"
  ],
  "question": "当全部记录都缺失时，合格率函数应该返回什么？",
  "data": "R 自带 mtcars、通勤时间和模拟数据",
  "setup": "# 运行准备 ----\n\nrequired_packages <- c(\"dplyr\", \"tidyr\", \"purrr\", \"tibble\", \"broom\", \"ggplot2\", \"scales\", \"showtext\")\nmissing_packages <- required_packages[\n  !vapply(required_packages, requireNamespace, logical(1), quietly = TRUE)\n]\nif (length(missing_packages) > 0) {\n  stop(\"请先安装以下 R 包：\", paste(missing_packages, collapse = \", \"))\n}\n\nsource(\"setup.R\")\nlibrary(dplyr)\nlibrary(tidyr)\nlibrary(purrr)\nlibrary(tibble)\nlibrary(broom)\nlibrary(ggplot2)\n\n# 图　R 语言编程进阶的知识结构\n# 章首插图见教材。",
  "snippets": [
   [
    29,
    128,
    "# 10.1  R 语言的对象与自定义函数 ----\n# 检查对象、函数参数和作用域。\n\n# 10.1.1  常用数据对象及其结构 ----\n# 表　R 语言常用对象结构\n\nobject_types <- tibble::tribble(\n  ~对象类型, ~结构, ~典型用途,\n  \"原子向量\", \"元素具有共同基本类型\", \"保存一个变量或一组同类值\",\n  \"列表\", \"元素可有不同类型和长度\", \"保存数据、模型、图形或错误对象\",\n  \"数据框 / tibble\", \"等长列组成的二维表\", \"保存每行对应一个观测的数据\",\n  \"函数\", \"参数、函数体和定义环境\", \"封装可重复的转换、统计或建模步骤\"\n)\n\nprint(as.data.frame(object_types), row.names = FALSE)\n\n# 比较按列提取后返回的数据框与逻辑向量。\nquality_b <- data.frame(batch_id = c(\"B003\",\"B004\",\"B007\",\"B010\"), passed = c(NA,TRUE,FALSE,TRUE))\nstr(quality_b[\"passed\"])\nstr(quality_b[[\"passed\"]])\n\n# 10.1.2  函数的定义与调用 ----\nmean_observed <- function(x) {\n  observed <- x[!is.na(x)]\n  mean(observed)\n}\nprint(mean_observed(c(1, 2, 3, NA)))\n\n# 10.1.3  函数的参数与返回值 ----\n\nsummarise_numeric <- function(x) {\n  if (!is.numeric(x) || is.complex(x) || !is.null(dim(x)) ||\n      length(x) == 0L) {\n    stop(\"x 必须是非空的一维实数向量。\")\n  }\n\n  observed <- x[!is.na(x)]\n  if (length(observed) < 2L) {\n    stop(\"x 至少需要两个非缺失观测。\")\n  }\n  if (any(!is.finite(observed))) {\n    stop(\"x 的非缺失观测必须是有限数。\")\n  }\n\n  tibble::tibble(\n    n_total = length(x),\n    n_observed = length(observed),\n    n_missing = sum(is.na(x)),\n    mean = mean(observed),\n    sd = stats::sd(observed),\n    median = stats::median(observed),\n    min = min(observed),\n    max = max(observed)\n  )\n}\n\nmpg_summary <- summarise_numeric(c(mtcars$mpg, NA_real_))\nstopifnot(mpg_summary$n_total == 33L, mpg_summary$n_missing == 1L)\n\n# 表　函数封装后的数值摘要结果\n\nmpg_summary_display <- mpg_summary |>\n  dplyr::transmute(\n    总数 = n_total,\n    有效数 = n_observed,\n    缺失数 = n_missing,\n    均值 = mean,\n    标准差 = sd,\n    中位数 = median,\n    最小值 = min,\n    最大值 = max\n  )\n\nprint(as.data.frame(mpg_summary_display), row.names = FALSE)\n\n# 10.1.4  变量的作用域 ----\n\ndefault_tax_rate <- 0.13\n\nadd_tax_implicit <- function(price) {\n  price * (1 + default_tax_rate)\n}\n\nadd_tax <- function(price, tax_rate = 0.13) {\n  if (!is.numeric(price) || length(price) == 0L ||\n      any(!is.finite(price)) || any(price < 0)) {\n    stop(\"price 必须是非空的非负有限数值向量。\")\n  }\n  if (!is.numeric(tax_rate) || length(tax_rate) != 1L ||\n      is.na(tax_rate) || !is.finite(tax_rate) || tax_rate < 0) {\n    stop(\"tax_rate 必须是单个非负有限数值。\")\n  }\n  price * (1 + tax_rate)\n}\n\nscope_comparison <- tibble::tibble(\n  function_style = c(\"隐式读取定义环境\", \"显式参数\"),\n  final_price = c(add_tax_implicit(100), add_tax(100))\n)"
   ],
   [
    129,
    258,
    "# 10.2  程序控制与重复计算 ----\n# 沿用 10.1 的函数，比较循环、向量化和映射。\n\n# 10.2.1  条件判断 ----\n\ninterpret_p <- function(p_value, alpha = 0.05) {\n  if (length(alpha) != 1L || !is.numeric(alpha) ||\n      is.na(alpha) || alpha <= 0 || alpha >= 1) {\n    stop(\"alpha 必须是 0 与 1 之间的单个数值。\")\n  }\n  if (length(p_value) != 1L || !is.numeric(p_value)) {\n    stop(\"p_value 必须是单个数值。\")\n  }\n  alpha_text <- format(alpha, trim = TRUE, scientific = FALSE)\n  if (is.na(p_value)) {\n    \"p 值缺失，不能据此作出检验判断\"\n  } else if (!is.finite(p_value) || p_value < 0 || p_value > 1) {\n    stop(\"非缺失 p 值必须位于 0 到 1 之间。\")\n  } else if (p_value < alpha) {\n    sprintf(\"在显著性水平 %s 下拒绝原假设\", alpha_text)\n  } else {\n    sprintf(\"在显著性水平 %s 下未拒绝原假设\", alpha_text)\n  }\n}\n\np_examples <- tibble::tibble(\n  p_value = c(0.003, 0.041, 0.120, NA_real_),\n  decision = c(interpret_p(0.003), interpret_p(0.041),\n               interpret_p(0.120), interpret_p(NA_real_))\n)\n\n# 10.2.2  循环语句 ----\n# 表　p 值判断函数示例\n\np_examples_display <- p_examples |>\n  dplyr::transmute(\n    `p 值` = format_p_value(p_value),\n    `按预设水平的判断` = decision\n  )\n\nprint(as.data.frame(p_examples_display), row.names = FALSE)\n\nsummary_variables <- c(\n  mpg = \"燃油效率（mpg）\",\n  hp = \"总马力（hp）\",\n  wt = \"车重（千磅）\"\n)\nsummary_list <- vector(\"list\", length(summary_variables))\n\nfor (i in seq_along(summary_variables)) {\n  current_var <- names(summary_variables)[i]\n  summary_list[[i]] <- summarise_numeric(mtcars[[current_var]]) |>\n    dplyr::mutate(variable = unname(summary_variables[i]), .before = 1)\n}\n\nfor_summary <- dplyr::bind_rows(summary_list)\n\n# 表　使用 for 循环批量计算变量摘要\n\nfor_summary_display <- for_summary |>\n  dplyr::transmute(\n    变量 = variable,\n    总数 = n_total,\n    有效数 = n_observed,\n    缺失数 = n_missing,\n    均值 = mean,\n    标准差 = sd,\n    中位数 = median,\n    最小值 = min,\n    最大值 = max\n  )\n\nprint(as.data.frame(for_summary_display), row.names = FALSE)\n\n# 10.2.3  向量化运算 ----\n\nmpg_group <- mtcars |>\n  tibble::rownames_to_column(\"model\") |>\n  dplyr::mutate(\n    efficiency_group = dplyr::if_else(\n      mpg >= mean(mpg),\n      \"高于或等于样本均值\",\n      \"低于样本均值\"\n    )\n  ) |>\n  dplyr::select(model, mpg, efficiency_group) |>\n  dplyr::slice_head(n = 8)\n\n# 表　向量化生成燃油效率分组\n\nmpg_group_display <- mpg_group |>\n  dplyr::transmute(\n    车型 = model,\n    `燃油效率（mpg）` = mpg,\n    相对样本均值 = efficiency_group\n  )\n\nprint(as.data.frame(mpg_group_display), row.names = FALSE)\n\n# 10.2.4  apply 函数族与映射函数 ----\n\nmap_summary <- names(summary_variables) |>\n  purrr::map(\\(var_name) {\n    summarise_numeric(mtcars[[var_name]]) |>\n      dplyr::mutate(\n        variable = unname(summary_variables[var_name]),\n        .before = 1\n      )\n  }) |>\n  purrr::list_rbind()\n\nstopifnot(isTRUE(all.equal(for_summary, map_summary, check.attributes = FALSE)))\n\n# 表　使用 purrr::map() 与 list_rbind() 批量计算变量摘要\n\nmap_summary_display <- map_summary |>\n  dplyr::transmute(\n    变量 = variable,\n    总数 = n_total,\n    有效数 = n_observed,\n    缺失数 = n_missing,\n    均值 = mean,\n    标准差 = sd,\n    中位数 = median,\n    最小值 = min,\n    最大值 = max\n  )\n\nprint(as.data.frame(map_summary_display), row.names = FALSE)"
   ],
   [
    259,
    400,
    "# 10.3  程序调试与错误处理 ----\n# 练习定位错误和保留失败任务的原因。\n\n# 10.3.1  R 脚本的组织与管理 ----\n# 表　项目脚本中常用的路径与文件函数\n\nproject_tools <- tibble::tribble(\n  ~函数, ~用途, ~使用边界,\n  \"`getwd()`\", \"交互检查当前工作目录\", \"不据此写死个人绝对路径\",\n  \"`list.files()`\", \"列出预期目录中的文件\", \"同时检查文件模式与数量\",\n  \"`file.exists()`\", \"检查输入或输出路径是否存在\", \"失败时给出明确错误\",\n  \"`file.path()`\", \"跨系统拼接相对路径片段\", \"路径起点应由项目约定\",\n  \"`dir.create()`\", \"显式创建派生输出目录\", \"检查返回值，不覆盖原始数据\"\n)\n\nprint(as.data.frame(project_tools), row.names = FALSE)\n\nif (FALSE) {\n\noutput_dir <- \"outputs\"\nif (!dir.exists(output_dir)) {\n  created <- dir.create(output_dir, recursive = TRUE)\n  if (!created) stop(\"无法创建输出目录：\", output_dir)\n}\n\nplot_path <- file.path(output_dir, \"model-diagnostics.png\")\n}\n\n# 10.3.2  常见程序错误与调试方法 ----\n# 表　R 中常用调试工具\n\ndebug_tools <- tibble::tribble(\n  ~工具, ~用途, ~适用边界,\n  \"`traceback()`\", \"查看最近一次错误的调用路径\", \"在交互会话中定位调用层级\",\n  \"`browser()`\", \"在函数内部暂停并检查对象\", \"定位后删除正文中的临时断点\",\n  \"`debugonce()`\", \"下一次调用函数时进入调试模式\", \"只影响一次交互式调用\",\n  \"`message()`\", \"发送轻量进度消息\", \"不是持久日志，也不能替代状态表\"\n)\n\nprint(as.data.frame(debug_tools), row.names = FALSE)\n\nmean_typo <- function(x) {\n  observed <- x[!is.na(x)]\n  mean(observe)\n}\ntryCatch(mean_typo(c(1, 2, 3, NA)),\n         error = function(e) conditionMessage(e))\n\n# 10.3.3  函数的输入检查 ----\n\n# 回看 10.1 的 summarise_numeric，检查非数值输入和缺失处理。\n\n# 10.3.4  错误捕获与批量计算 ----\n\nstrict_log <- function(x) {\n  if (!is.numeric(x) || length(x) != 1L ||\n      is.na(x) || !is.finite(x) || x <= 0) {\n    stop(\"x 必须是单个正的有限数值。\")\n  }\n  log(x)\n}\n\nrun_log_task <- function(x) {\n  tryCatch(\n    tibble::tibble(\n      input = x,\n      success = TRUE,\n      result = strict_log(x),\n      error_message = NA_character_\n    ),\n    error = function(e) {\n      tibble::tibble(\n        input = x,\n        success = FALSE,\n        result = NA_real_,\n        error_message = conditionMessage(e)\n      )\n    }\n  )\n}\n\nlog_results <- c(10, 1, 0, -2) |>\n  purrr::map(run_log_task) |>\n  purrr::list_rbind()\n\nstopifnot(\n  sum(!log_results$success) == 2L,\n  all(nzchar(log_results$error_message[!log_results$success]))\n)\n\n# 表　tryCatch() 在批量计算中的错误隔离\n\nlog_results_display <- log_results |>\n  dplyr::transmute(\n    输入 = input,\n    结果 = result,\n    状态 = dplyr::if_else(success, \"成功\", \"失败\"),\n    错误信息 = dplyr::coalesce(error_message, \"\")\n  )\n\nprint(as.data.frame(log_results_display), row.names = FALSE)\n\nstrict_sqrt <- function(x) {\n  if (!is.numeric(x) || length(x) != 1L ||\n      is.na(x) || !is.finite(x) || x < 0) {\n    stop(\"x 必须是单个非负有限数值。\")\n  }\n  sqrt(x)\n}\n\nsafe_sqrt <- purrr::safely(\n  strict_sqrt,\n  otherwise = NA_real_,\n  quiet = TRUE\n)\n\nsqrt_results <- tibble::tibble(input = c(4, 9, -1, 16)) |>\n  dplyr::mutate(\n    run = purrr::map(input, safe_sqrt),\n    success = purrr::map_lgl(run, \\(x) is.null(x$error)),\n    result = purrr::map_dbl(run, \"result\"),\n    error_message = purrr::map_chr(\n      run,\n      \\(x) if (is.null(x$error)) \"\" else conditionMessage(x$error)\n    )\n  ) |>\n  dplyr::select(-run)\n\nstopifnot(sum(!sqrt_results$success) == 1L)\n\n# 表　purrr::safely() 批量运行结果\n\nsqrt_results_display <- sqrt_results |>\n  dplyr::transmute(\n    输入 = input,\n    结果 = result,\n    状态 = dplyr::if_else(success, \"成功\", \"失败\"),\n    错误信息 = error_message\n  )\n\nprint(as.data.frame(sqrt_results_display), row.names = FALSE)"
   ],
   [
    401,
    674,
    "# 10.4  蒙特卡洛模拟与自助法 ----\n# 固定种子，比较模拟误差、覆盖率和自助区间。\n\n# 10.4.1  随机数的生成与模拟计算 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 10.4.2  蒙特卡洛模拟 ----\n\nvalidate_seed <- function(seed) {\n  if (!is.numeric(seed) || length(seed) != 1L ||\n      is.na(seed) || !is.finite(seed) ||\n      seed != floor(seed) || abs(seed) > .Machine$integer.max) {\n    stop(\"seed 必须是 R 整数范围内的单个有限整数。\")\n  }\n  as.integer(seed)\n}\n\nsimulate_pi_path <- function(n_max, seed) {\n  if (!is.numeric(n_max) || length(n_max) != 1L ||\n      is.na(n_max) || !is.finite(n_max) ||\n      n_max < 100L || n_max != floor(n_max) ||\n      n_max > .Machine$integer.max) {\n    stop(\"n_max 必须是 R 整数范围内且不小于 100 的一个整数。\")\n  }\n\n  n_max <- as.integer(n_max)\n  seed <- validate_seed(seed)\n  set.seed(seed)\n  x <- stats::runif(n_max, -1, 1)\n  y <- stats::runif(n_max, -1, 1)\n  inside <- x^2 + y^2 <= 1\n  iteration <- seq_len(n_max)\n  p_hat <- cumsum(inside) / iteration\n\n  tibble::tibble(\n    iteration = iteration,\n    x = x,\n    y = y,\n    inside = inside,\n    pi_estimate = 4 * p_hat,\n    estimated_mc_se = 4 * sqrt(p_hat * (1 - p_hat) / iteration)\n  )\n}\n\npi_path <- simulate_pi_path(n_max = 50000L, seed = 2026)\npi_checkpoints <- c(100L, 1000L, 10000L, 50000L)\npi_results <- pi_path |>\n  dplyr::filter(iteration %in% pi_checkpoints) |>\n  dplyr::mutate(absolute_error = abs(pi_estimate - pi))\n\nstopifnot(nrow(pi_results) == length(pi_checkpoints))\n\n# 表　不同模拟次数下的 Monte Carlo 圆周率估计\n\npi_results_display <- pi_results |>\n  dplyr::transmute(\n    模拟次数 = iteration,\n    `π 估计值` = pi_estimate,\n    绝对误差 = absolute_error,\n    `模拟标准误` = estimated_mc_se\n  )\n\nprint(as.data.frame(pi_results_display), row.names = FALSE)\n\n# 图　蒙特卡洛方法估计圆周率的随机落点\n\npi_points <- pi_path |>\n  dplyr::slice_head(n = 2000) |>\n  dplyr::mutate(\n    point_location = dplyr::if_else(inside, \"圆内\", \"圆外\"),\n    point_location = factor(point_location, levels = c(\"圆内\", \"圆外\"))\n  )\n\ncircle_df <- tibble::tibble(\n  angle = seq(0, 2 * pi, length.out = 300),\n  x = cos(angle),\n  y = sin(angle)\n)\n\nprint(\n  ggplot(pi_points, aes(x = x, y = y, color = point_location)) +\n    geom_point(size = 2.8, alpha = 0.65) +\n    geom_path(data = circle_df, aes(x = x, y = y), inherit.aes = FALSE, colour = book_ink, linewidth = 1.1) +\n    coord_fixed() +\n    scale_color_book() +\n    labs(\n      x = \"横坐标\",\n      y = \"纵坐标\",\n      color = \"随机点位置\"\n    ) +\n    theme_book()\n)\n\n# 图　蒙特卡洛圆周率估计的收敛过程\n\nprint(\n  ggplot(\n    dplyr::filter(pi_path, iteration >= 20),\n    aes(x = iteration, y = pi_estimate)\n  ) +\n    geom_line(color = book_line, linewidth = 1.1, alpha = 0.85) +\n    geom_hline(\n      yintercept = pi,\n      color = book_ink,\n      linetype = \"dashed\",\n      linewidth = 1\n    ) +\n    coord_cartesian(ylim = c(2.7, 3.6)) +\n    labs(\n      x = \"模拟次数 n\",\n      y = \"π 估计值\",\n      caption = \"红色虚线表示 π 的真实值\"\n    ) +\n    theme_book()\n)\n\nmu <- 50                               # 总体均值\nsigma <- 10                            # 总体标准差\nn <- 25L                               # 每次抽样的样本量\nB <- 10000L                            # 重复抽样次数\nt_crit <- qt(0.975, df = n - 1)        # t 分布的分位数\n\nlower <- numeric(B)\nupper <- numeric(B)\n\nset.seed(2026)\nfor (b in seq_len(B)) {\n  x <- rnorm(n, mean = mu, sd = sigma)\n  x_bar <- mean(x)\n  half_width <- t_crit * sd(x) / sqrt(n)\n  lower[b] <- x_bar - half_width\n  upper[b] <- x_bar + half_width\n}\n\n# 判断每个区间是否包含总体均值，并计算累计覆盖比例\nci_results <- tibble::tibble(\n  trial = seq_len(B),\n  lower = lower,\n  upper = upper,\n  covered = lower <= mu & mu <= upper,\n  hits = cumsum(covered),\n  coverage = hits / trial\n)\n\n# 图　前 50 次抽样所得总体均值的 95% 置信区间\n\nci_first <- dplyr::slice_head(ci_results, n = 50)\n\nprint(\n  ggplot(ci_first, aes(x = trial)) +\n    geom_hline(yintercept = mu, linetype = \"dashed\") +\n    geom_segment(aes(xend = trial, y = lower, yend = upper,\n                     color = covered), linewidth = 0.8) +\n    geom_point(aes(y = (lower + upper) / 2, shape = covered,\n                   color = covered), size = 2.7, stroke = 0.8) +\n    scale_color_manual(values = c(\"TRUE\" = book_line,\n                                  \"FALSE\" = book_orange)) +\n    scale_shape_manual(values = c(\"TRUE\" = 16, \"FALSE\" = 4)) +\n    guides(color = \"none\", shape = \"none\") +\n    labs(x = \"抽样序号\", y = \"总体均值的置信区间\",\n         caption = \"水平虚线表示总体均值，圆点和叉号分别标记覆盖和未覆盖时的样本均值\") +\n    theme_book()\n)\n\n# 表　不同重复抽样次数下总体均值置信区间的覆盖率估计\n\nstopifnot(nrow(ci_results) == B, all(lower <= upper))\nci_table <- ci_results |>\n  dplyr::filter(trial %in% c(100L, 1000L, 10000L)) |>\n  dplyr::transmute(\n    重复抽样次数 = trial,\n    覆盖次数 = hits,\n    未覆盖次数 = trial - hits,\n    `覆盖比例（%）` = 100 * coverage\n  )\n\nprint(as.data.frame(ci_table), row.names = FALSE)\n\n# 10.4.3  自助法及其应用 ----\n\nbootstrap_mean <- function(x, replicates = 2000L, seed = 2026) {\n  if (!is.numeric(x) || length(x) < 2L ||\n      anyNA(x) || any(!is.finite(x))) {\n    stop(\"x 至少需要两个非缺失有限数值。\")\n  }\n  if (!is.numeric(replicates) || length(replicates) != 1L ||\n      is.na(replicates) || !is.finite(replicates) ||\n      replicates < 200L || replicates != floor(replicates) ||\n      replicates > .Machine$integer.max) {\n    stop(\"replicates 必须是 R 整数范围内且不小于 200 的一个整数。\")\n  }\n  replicates <- as.integer(replicates)\n  seed <- validate_seed(seed)\n  set.seed(seed)\n  n <- length(x)\n  boot_means <- purrr::map_dbl(seq_len(replicates), \\(i) {\n    mean(sample(x, size = n, replace = TRUE))\n  })\n\n  list(\n    summary = tibble::tibble(\n      n = n,\n      replicates = replicates,\n      sample_mean = mean(x),\n      bootstrap_se = stats::sd(boot_means),\n      percentile_low = unname(stats::quantile(boot_means, 0.025)),\n      percentile_high = unname(stats::quantile(boot_means, 0.975))\n    ),\n    draws = boot_means\n  )\n}\n\ncommute_time_minutes <- c(\n  25, 30, 45, 20, 60, 35, 40, 28,\n  33, 50, 22, 38, 42, 29, 31\n)\nbootstrap_result <- bootstrap_mean(\n  commute_time_minutes,\n  replicates = 2000L,\n  seed = 2026\n)\n\nstopifnot(\n  length(bootstrap_result$draws) == 2000L,\n  bootstrap_result$summary$percentile_low <\n    bootstrap_result$summary$percentile_high\n)\n\n# 表　自助法均值估计结果（时间及标准误单位：分钟）\n\nbootstrap_table_display <- bootstrap_result$summary |>\n  dplyr::transmute(\n    样本量 = n,\n    重抽样次数 = replicates,\n    `样本均值` = sample_mean,\n    `标准误` = bootstrap_se,\n    `区间下限` = percentile_low,\n    `区间上限` = percentile_high\n  )\n\nprint(as.data.frame(bootstrap_table_display), row.names = FALSE)\n\n# 图　重抽样均值的重抽样分布\n\nbootstrap_df <- tibble::tibble(\n  bootstrap_mean = bootstrap_result$draws\n)\n\nci_values <- c(\n  bootstrap_result$summary$percentile_low,\n  bootstrap_result$summary$percentile_high\n)\nmean_value <- bootstrap_result$summary$sample_mean\n\nprint(\n  ggplot(bootstrap_df, aes(x = bootstrap_mean)) +\n    geom_histogram(aes(y = after_stat(density)), bins = 30,\n                   fill = book_blue, color = \"white\", alpha = 0.8) +\n    geom_density(color = book_line, linewidth = 1.1) +\n    geom_vline(xintercept = mean_value, color = book_ink, linewidth = 1.1) +\n    geom_vline(\n      xintercept = ci_values,\n      color = book_ink,\n      linetype = \"dashed\",\n      linewidth = 1.1\n    ) +\n    labs(\n      x = \"重抽样均值\",\n      y = \"密度\",\n      caption = \"红色实线表示原样本均值，红色虚线表示 95% 自助百分位区间端点\"\n    ) +\n    theme_book()\n)"
   ],
   [
    675,
    916,
    "# 10.5  综合案例：汽车燃油效率的分组回归分析 ----\n# 按气缸数拟合，检查各组斜率、联合检验及失败状态。\n\n# 10.5.1  研究问题与数据准备 ----\ncar_data <- mtcars |>\n  tibble::rownames_to_column(\"model\") |>\n  dplyr::transmute(\n    model,\n    mpg,\n    weight_1000_lb = wt,\n    horsepower = hp,\n    cylinders = factor(cyl)\n  )\n\n# 10.5.2  分组数据的组织 ----\nnested_data <- car_data |>\n  dplyr::group_by(cylinders) |>\n  tidyr::nest() |>\n  dplyr::ungroup() |>\n  dplyr::arrange(as.integer(as.character(cylinders)))\nprint(purrr::map_int(nested_data$data, nrow))\n\n# 10.5.3  回归模型的批量拟合 ----\nfit_group_model <- function(data) {\n  required <- c(\"mpg\", \"weight_1000_lb\")\n  if (!all(required %in% names(data))) {\n    stop(\"数据缺少 mpg 或 weight_1000_lb。\")\n  }\n  if (!all(vapply(data[required], is.numeric, logical(1)))) {\n    stop(\"mpg 和 weight_1000_lb 必须是数值变量。\")\n  }\n  complete <- data |>\n    dplyr::filter(\n      dplyr::if_all(\n        dplyr::all_of(required),\n        \\(x) !is.na(x) & is.finite(x)\n      )\n    )\n  if (nrow(complete) < 6L) {\n    stop(\"完整观测少于 6，停止该组教学模型。\")\n  }\n  if (dplyr::n_distinct(complete$weight_1000_lb) < 2L) {\n    stop(\"weight_1000_lb 没有足够变异。\")\n  }\n  if (dplyr::n_distinct(complete$mpg) < 2L) {\n    stop(\"mpg 没有足够变异。\")\n  }\n  stats::lm(mpg ~ weight_1000_lb, data = complete)\n}\none_model <- fit_group_model(nested_data$data[[1]])\nprint(coef(one_model))\n\nmodel_by_cyl <- nested_data |>\n  dplyr::mutate(\n    model_fit = purrr::map(data, fit_group_model),\n    model_glance = purrr::map(model_fit, broom::glance),\n    model_tidy = purrr::map(\n      model_fit, \\(fit) broom::tidy(fit, conf.int = TRUE)\n    )\n  )\n\n# 10.5.4  模型结果的提取与比较 ----\nmodel_glance <- model_by_cyl |>\n  dplyr::select(cylinders, model_glance) |>\n  tidyr::unnest(model_glance) |>\n  dplyr::ungroup() |>\n  dplyr::transmute(\n    cylinders,\n    n = nobs,\n    r_squared = r.squared,\n    adjusted_r_squared = adj.r.squared,\n    residual_se_mpg = sigma,\n    model_p_value = p.value\n  )\n\nstopifnot(\n  nrow(model_glance) == 3L,\n  all(model_glance$n >= 6L)\n)\n\n# 表　按气缸数批量拟合一元回归模型\n\nmodel_glance_display <- model_glance |>\n  dplyr::transmute(\n    气缸数 = cylinders,\n    样本量 = n,\n    `R²` = r_squared,\n    `调整 R²` = adjusted_r_squared,\n    `残差标准误（mpg）` = residual_se_mpg,\n    `整体模型 p 值` = format_p_value(model_p_value)\n  )\n\nprint(as.data.frame(model_glance_display), row.names = FALSE)\n\nmodel_coefs <- model_by_cyl |>\n  dplyr::select(cylinders, model_tidy) |>\n  tidyr::unnest(model_tidy) |>\n  dplyr::ungroup() |>\n  dplyr::filter(term == \"weight_1000_lb\") |>\n  dplyr::transmute(\n    cylinders,\n    estimate,\n    std_error = std.error,\n    t_statistic = statistic,\n    p_value = p.value,\n    conf_low = conf.low,\n    conf_high = conf.high\n  )\n\nstopifnot(\n  nrow(model_coefs) == 3L,\n  isTRUE(all.equal(\n    model_coefs$conf_low,\n    purrr::map_dbl(model_by_cyl$model_fit, \\(fit) stats::confint(fit)[2, 1]),\n    tolerance = 1e-10\n  ))\n)\n\n# 表　按气缸数提取车重系数（单位：mpg/千磅）\n\nmodel_coefs_display <- model_coefs |>\n  dplyr::transmute(\n    气缸数 = cylinders,\n    车重系数 = estimate,\n    标准误 = std_error,\n    `t 值` = t_statistic,\n    `p 值` = format_p_value(p_value),\n    `95% 置信区间` = sprintf(\"[%.3f, %.3f]\", conf_low, conf_high)\n  )\n\nprint(as.data.frame(model_coefs_display), row.names = FALSE)\n\n# 图　不同气缸数组中车重系数的估计值与 95% 置信区间\n\nprint(\n  ggplot(\n    model_coefs,\n    aes(x = cylinders, y = estimate, color = cylinders)\n  ) +\n    geom_hline(yintercept = 0, linetype = \"dashed\", color = \"grey45\") +\n    geom_errorbar(\n      aes(ymin = conf_low, ymax = conf_high),\n      width = 0.12,\n      linewidth = 1.1\n    ) +\n    geom_point(size = 3.6) +\n    scale_color_book(values = c(\"4\" = book_line, \"6\" = book_orange,\n                                \"8\" = nature_colors[3]), guide = \"none\") +\n    labs(\n      x = \"气缸数\",\n      y = \"车重系数（mpg/千磅）\"\n    ) +\n    theme_book()\n)\n\n# 各组截距可以不同，斜率相同\nfit_common <- lm(mpg ~ cylinders + weight_1000_lb, data = car_data)\n\n# 各组截距和斜率均可以不同\nfit_interaction <- lm(mpg ~ cylinders * weight_1000_lb, data = car_data)\n\n# 联合检验车重与气缸数组别的交互项\nslope_test <- anova(fit_common, fit_interaction)\nprint(slope_test)\n\n# 10.5.5  批量建模中的错误处理 ----\n\nreal_model_tasks <- split(car_data, car_data$cylinders) |>\n  purrr::imap(\\(data, group_name) {\n    tibble::tibble(\n      task_name = paste0(group_name, \" 缸真实分组\"),\n      data = list(data)\n    )\n  }) |>\n  purrr::list_rbind()\n\nmodel_tasks <- dplyr::bind_rows(\n  real_model_tasks,\n  tibble::tibble(\n    task_name = \"教学短样本（预期失败）\",\n    data = list(dplyr::slice_head(car_data, n = 3))\n  )\n)\n\nsafe_fit <- purrr::safely(\n  fit_group_model,\n  otherwise = NULL,\n  quiet = TRUE\n)\n\nsafe_model_status <- model_tasks |>\n  dplyr::mutate(\n    run = purrr::map(data, safe_fit),\n    success = purrr::map_lgl(run, \\(x) is.null(x$error)),\n    error_message = purrr::map_chr(\n      run,\n      \\(x) if (is.null(x$error)) \"\" else conditionMessage(x$error)\n    )\n  ) |>\n  dplyr::select(task_name, success, error_message)\n\nstopifnot(\n  sum(!safe_model_status$success) == 1L,\n  nzchar(safe_model_status$error_message[!safe_model_status$success])\n)\n\n# 表　带错误隔离的批量建模状态\n\nsafe_model_status_display <- safe_model_status |>\n  dplyr::transmute(\n    任务 = task_name,\n    状态 = dplyr::if_else(success, \"成功\", \"失败\"),\n    错误信息 = error_message\n  )\n\nprint(as.data.frame(safe_model_status_display), row.names = FALSE)\n\nreturns_error <- function(expr) {\n  inherits(\n    tryCatch(force(expr), error = identity),\n    \"error\"\n  )\n}\n\nstopifnot(\n  returns_error(summarise_numeric(matrix(1:4, nrow = 2))),\n  returns_error(summarise_numeric(1:3 + 1i)),\n  returns_error(summarise_numeric(numeric(0))),\n  returns_error(summarise_numeric(c(NA_real_, NA_real_))),\n  returns_error(summarise_numeric(c(1, Inf))),\n  returns_error(add_tax(100, tax_rate = NA_real_)),\n  returns_error(interpret_p(1.2)),\n  returns_error(simulate_pi_path(10L, seed = 1)),\n  returns_error(simulate_pi_path(Inf, seed = 1)),\n  returns_error(simulate_pi_path(100L, seed = 1.5)),\n  returns_error(bootstrap_mean(c(1, NA_real_))),\n  returns_error(bootstrap_mean(c(1, 2), replicates = Inf)),\n  returns_error(fit_group_model(\n    dplyr::mutate(car_data, mpg = as.character(mpg))\n  )),\n  returns_error(fit_group_model(dplyr::slice_head(car_data, n = 3)))\n)"
   ]
  ]
 },
 {
  "id": "ch11",
  "title": "Quarto 动态报告",
  "sections": [
   "Quarto 动态报告概述",
   "Quarto 文档的基本结构与编写方法",
   "统计分析结果的动态呈现",
   "报告的输出、更新与复现",
   "综合案例：汽车燃油效率分组报告的批量生成"
  ],
  "sec": 3,
  "name": "让结论随模型更新",
  "task": "打开 practice.qmd，给模型加入马力。检查系数表、区间和正文中的斜率能否同步更新，重写解释。",
  "starter": "# 报告修改前，先在此处比较模型。\nm <- lm(mpg ~ wt, data = mtcars)\nprint(confint(m, \"wt\"))\n# TODO 比较 update(m, . ~ . + hp) 的结果，并修改练习报告。",
  "packages": [
   "broom",
   "dplyr",
   "ggplot2",
   "showtext",
   "tibble",
   "tidyr"
  ],
  "question": "改了回归模型，报告中哪些地方也要变？",
  "data": "mtcars、practice.qmd、resources/reports/ch11 中的参数化模板",
  "setup": "# 报告中的代码选项请在 practice.qmd 中查看，保留以 #| 开头的行。\n\n# 运行准备 ----\n# 另行生成报告时才需要 Quarto 和模板指定的程序包。\n\nrequired_packages <- c(\"dplyr\", \"tidyr\", \"ggplot2\", \"broom\", \"tibble\", \"showtext\")\n\nmissing_packages <- required_packages[\n  !vapply(required_packages, requireNamespace, logical(1), quietly = TRUE)\n]\n\nif (length(missing_packages) > 0L) {\n  stop(\"请先在控制台安装以下 R 包：\", paste(missing_packages, collapse = \", \"))\n}\n\nsource(\"setup.R\")\nlibrary(dplyr)\nlibrary(tidyr)\nlibrary(ggplot2)\nlibrary(broom)\nlibrary(tibble)\n\n# 图　可重复报告的生成与核查路径\n# 章首插图见教材。",
  "snippets": [
   [
    33,
    60,
    "# 11.1  Quarto 动态报告概述 ----\n# 辨认源文件和交付文件。\n\n# 11.1.1  动态报告的概念与特点 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 11.1.2  统计分析报告的基本结构 ----\n# 表　可重复报告的组成部分与基本要求\n\ndelivery_elements <- tibble::tribble(\n  ~组成部分, ~最低要求, ~常见失效方式,\n  \"数据\", \"来源、范围、变量口径和版本可追溯\", \"覆盖原始文件或来源不清\",\n  \"代码\", \"从项目目录可运行，输入与失败条件明确\", \"依赖工作区对象或个人绝对路径\",\n  \"结构化结果\", \"表图由代码生成，模型输出经整理\", \"粘贴控制台输出或手工改数字\",\n  \"正文解释\", \"报告估计、不确定性、单位与适用边界\", \"只写显著/不显著或把关联写成因果\",\n  \"环境元数据\", \"记录 R、Quarto、关键包和随机设置\", \"只保存输出，不记录计算环境\",\n  \"输出文件\", \"完整 HTML 及依赖资源通过链接和视觉检查\", \"只复制 index.html，遗漏资源目录\"\n)\n\nprint(as.data.frame(delivery_elements), row.names = FALSE)\n\n# 11.1.3  Quarto 文档的创建与渲染 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 11.1.4  Quarto 文档的生成原理 ----\n# 图　R 代码、文稿与输出格式之间的关系\n# 章首插图见教材。"
   ],
   [
    61,
    115,
    "# 11.2  Quarto 文档的基本结构与编写方法 ----\n# 对照 practice.qmd 阅读 YAML、Markdown 和执行选项。\n\n# 11.2.1  文档头部与 YAML 设置 ----\n# 表　Quarto 元数据的三个常用作用域\n\nmetadata_scope <- tibble::tribble(\n  ~位置, ~适用范围, ~适合放置的内容, ~审查要点,\n  \"_quarto.yml\", \"整个项目\", \"书籍结构、主题、输出目录、统一文献\", \"避免章内重复定义全局规则\",\n  \"目录/_metadata.yml\", \"目录及其子目录\", \"某类报告共享的格式或执行选项\", \"确认不会意外覆盖项目约定\",\n  \"文档 YAML\", \"单个文档\", \"标题、作者、该报告特有参数\", \"只写本文件确需覆盖的设置\"\n)\n\nprint(as.data.frame(metadata_scope), row.names = FALSE)\n\n# 11.2.2  Markdown 的基本语法 ----\n# 表　统计报告常用的 Markdown 与 Quarto 元素\n\nmarkdown_elements <- tibble::tribble(\n  ~元素, ~源文件写法, ~用途,\n  \"标题\", \"## 结果\", \"建立可导航的内容层级\",\n  \"强调\", \"**关键结论**\", \"突出少量真正重要的信息\",\n  \"行内代码\", \"`broom::tidy()`\", \"准确标记对象、函数和参数\",\n  \"链接\", \"[说明文字](URL)\", \"指向数据、软件或方法来源\",\n  \"行内公式\", \"$R^2$\", \"在句内表达短公式或符号\",\n  \"显示公式\", \"$$ ... $$\", \"长式独立展示；需要定位时再加标签\",\n  \"引文\", \"[@citation-key]\", \"连接正文主张与文献元数据\",\n  \"脚注\", \"[^note]\", \"放置不影响主线的补充说明\",\n  \"callout\", \"callout-note 围栏\", \"标记提醒、边界或错误风险\"\n)\n\nprint(as.data.frame(markdown_elements), row.names = FALSE)\n\n# 11.2.3  数学公式与文献引用 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 11.2.4  R 代码块与行内代码 ----\n# 表　正式报告中常用的代码块选项\n\nchunk_options <- tibble::tribble(\n  ~选项, ~作用, ~使用边界,\n  \"label\", \"建立稳定对象标识和交叉引用锚点\", \"全项目唯一；图、表、公式使用规定前缀\",\n  \"echo\", \"控制是否显示源代码\", \"核心教学逻辑显示，辅助美化隐藏\",\n  \"include\", \"控制代码与输出是否进入正文\", \"设置和测试块通常为 false\",\n  \"warning / message\", \"控制警告和消息的正文显示\", \"可隐藏展示，但质量检查不能忽略异常\",\n  \"fig-cap / tbl-cap\", \"生成自动编号题注\", \"题注说明对象，不重复正文结论\",\n  \"out-width\", \"控制图像在页面中的显示宽度\", \"复杂图显式覆盖公共默认值\",\n  \"results\", \"控制文本结果如何进入文档\", \"正式结果整理为表，不粘贴控制台输出\"\n)\n\nprint(as.data.frame(chunk_options), row.names = FALSE)\n\n# 11.2.5  图表编号与交叉引用 ----\n# 阅读教材本小节，结合下一段示例理解。"
   ],
   [
    116,
    304,
    "# 11.3  统计分析结果的动态呈现 ----\n# 拟合汽车模型，核对表、图与行内数值。\n\n# 11.3.1  分析数据的准备 ----\n\ncar_report_data <- tibble::rownames_to_column(\n  datasets::mtcars,\n  var = \"model_name\"\n) |>\n  dplyr::transmute(\n    model_name,\n    mpg,\n    weight_1000_lb = wt,\n    horsepower = hp,\n    cylinders = as.integer(cyl),\n    transmission = factor(\n      am,\n      levels = c(0, 1),\n      labels = c(\"自动挡\", \"手动挡\")\n    )\n  )\n\nstopifnot(\n  nrow(car_report_data) == 32L,\n  all(c(4L, 6L, 8L) %in% unique(car_report_data$cylinders)),\n  all(is.finite(car_report_data$mpg)),\n  all(is.finite(car_report_data$weight_1000_lb))\n)\n\n# 11.3.2  统计表与统计图的生成 ----\n# 表　汽车燃油效率报告示例数据（前 8 行）\n\ncar_preview <- car_report_data |>\n  dplyr::slice_head(n = 8L) |>\n  dplyr::transmute(\n    车型 = model_name,\n    `燃油效率（mpg）` = mpg,\n    `车重（千磅）` = weight_1000_lb,\n    `马力（hp）` = horsepower,\n    气缸数 = cylinders,\n    变速箱 = transmission\n  )\n\nprint(as.data.frame(car_preview), row.names = FALSE)\n\n# 图　示例车型的车重与燃油效率关系\n\nprint(\n  ggplot(\n    car_report_data,\n    aes(\n      x = weight_1000_lb,\n      y = mpg,\n      color = factor(cylinders)\n    )\n  ) +\n    geom_point(aes(shape = factor(cylinders)), size = 2.5, alpha = 0.85) +\n    geom_smooth(\n      aes(group = 1),\n      method = \"lm\",\n      formula = y ~ x,\n      se = TRUE,\n      color = book_ink,\n      fill = book_pale, alpha = 0.75,\n      linewidth = 1.1\n    ) +\n    scale_color_book(values = c(\"4\" = book_line, \"6\" = book_orange,\n                                \"8\" = nature_colors[3])) +\n    theme_book() +\n    labs(\n      x = \"车重（千磅）\",\n      y = \"燃油效率（mpg）\",\n      color = \"气缸数\", shape = \"气缸数\"\n    )\n)\n\n# 11.3.3  回归分析结果的提取与整理 ----\n\nfit_mpg <- stats::lm(\n  mpg ~ weight_1000_lb + horsepower,\n  data = car_report_data\n)\n\nmodel_coef_analysis <- broom::tidy(\n  fit_mpg,\n  conf.int = TRUE,\n  conf.level = 0.95\n)\n\nmodel_fit_analysis <- broom::glance(fit_mpg)\n\nstopifnot(\n  nrow(stats::model.frame(fit_mpg)) == 32L,\n  all(is.finite(model_coef_analysis$estimate)),\n  isTRUE(all.equal(\n    unname(model_coef_analysis$conf.low),\n    unname(stats::confint(fit_mpg)[, 1]),\n    tolerance = 1e-10\n  )),\n  isTRUE(all.equal(\n    unname(model_coef_analysis$conf.high),\n    unname(stats::confint(fit_mpg)[, 2]),\n    tolerance = 1e-10\n  ))\n)\n\n# 表　车辆燃油效率回归模型的系数估计\n\nmodel_coef_display <- model_coef_analysis |>\n  dplyr::mutate(\n    variable_label = dplyr::recode(\n      term,\n      `(Intercept)` = \"截距\",\n      weight_1000_lb = \"车重（千磅）\",\n      horsepower = \"马力（hp）\"\n    ),\n    confidence_interval = sprintf(\n      \"[%.3f, %.3f]\",\n      conf.low,\n      conf.high\n    )\n  ) |>\n  dplyr::transmute(\n    变量 = variable_label,\n    估计值 = estimate,\n    标准误 = std.error,\n    `t 值` = statistic,\n    `p 值` = format_p_value(p.value),\n    `95% 置信区间` = confidence_interval\n  )\n\nprint(as.data.frame(model_coef_display), row.names = FALSE)\n\n# 表　车辆燃油效率回归模型的整体拟合指标\n\nmodel_fit_display <- tibble::tibble(\n  metric = c(\n    \"样本量\",\n    \"判定系数 R²\",\n    \"调整 R²\",\n    \"残差标准误（mpg）\",\n    \"F 统计量\",\n    \"整体模型 p 值\"\n  ),\n  value = c(\n    stats::nobs(fit_mpg),\n    model_fit_analysis$r.squared,\n    model_fit_analysis$adj.r.squared,\n    model_fit_analysis$sigma,\n    model_fit_analysis$statistic,\n    model_fit_analysis$p.value\n  ),\n  display_value = c(\n    as.character(stats::nobs(fit_mpg)),\n    sprintf(\"%.3f\", model_fit_analysis$r.squared),\n    sprintf(\"%.3f\", model_fit_analysis$adj.r.squared),\n    sprintf(\"%.3f\", model_fit_analysis$sigma),\n    sprintf(\"%.3f\", model_fit_analysis$statistic),\n    format_p_value(model_fit_analysis$p.value)\n  )\n) |>\n  dplyr::transmute(指标 = metric, 取值 = display_value)\n\nprint(as.data.frame(model_fit_display), row.names = FALSE)\n\nweight_result <- model_coef_analysis |>\n  dplyr::filter(term == \"weight_1000_lb\")\n\nhorsepower_result <- model_coef_analysis |>\n  dplyr::filter(term == \"horsepower\")\n\nweight_p_text <- if (\n  weight_result$p.value < 0.001\n) \"小于 0.001\" else sprintf(\"为 %.3f\", weight_result$p.value)\n\nhorsepower_p_text <- if (\n  horsepower_result$p.value < 0.001\n) \"小于 0.001\" else sprintf(\"为 %.3f\", horsepower_result$p.value)\n\n# 11.3.4  正文中统计结果的动态更新 ----\nreport_n <- stats::nobs(fit_mpg)\nreport_weight <- unname(stats::coef(fit_mpg)[\"weight_1000_lb\"])\n\ninline_source <- paste0(\n  \"本次模型使用 `r report_n` 个观测；\\n\",\n  '车重系数为 `r sprintf(\"%.3f\", report_weight)`。'\n)\ncat(inline_source, \"\\n\")"
   ],
   [
    305,
    370,
    "# 11.4  报告的输出、更新与复现 ----\n# 核对模板、执行模式和环境记录。\n\n# 11.4.1  报告的输出格式 ----\n# 表　常见报告格式的用途与检查重点\n\nformat_boundaries <- tibble::tribble(\n  ~对象, ~适合用途, ~需要单独检查的内容,\n  \"完整 HTML\", \"在线阅读、导航、交叉链接和代码交互\", \"依赖资源、断链、表格宽度和运行错误\",\n  \"PDF\", \"固定页面阅读、打印和批注\", \"字体、分页、宽表、流程图和公式\",\n  \"Word\", \"需要修订模式的协作编辑\", \"参考文献、样式映射、浮动对象和分页\",\n  \"幻灯片\", \"口头汇报与课堂展示\", \"信息密度、字号、动画和演讲节奏\"\n)\n\nprint(as.data.frame(format_boundaries), row.names = FALSE)\n\n# 11.4.2  Quarto 项目的组织与配置 ----\n# 表　可重复报告项目的常见文件结构\n\nproject_structure <- tibble::tribble(\n  ~文件或目录, ~主要内容, ~编写建议,\n  \"report.qmd\", \"报告正文、代码块、图表和引用\", \"解释紧跟核心输出，不堆叠裸结果\",\n  \"data/\", \"原始数据和只由代码生成的分析数据\", \"原始文件只读，记录版本与许可\",\n  \"R/\", \"可复用的数据处理、建模和绘图函数\", \"输入、输出和失败条件明确\",\n  \"scripts/\", \"准备数据、批量渲染和质量检查\", \"失败时非零退出并保留日志\",\n  \"figures/\", \"外部图片与不可由代码生成的资源\", \"文件名语义化并说明来源\",\n  \"_quarto.yml\", \"项目结构、主题、格式和公共元数据\", \"集中维护，不在章节重复\",\n  \"references.bib\", \"经核验的参考文献元数据\", \"引用键唯一，无法核验项不猜测\",\n  \"output/\", \"生成的 HTML、日志和其他输出\", \"可再生输出与内容源分开\"\n)\n\nprint(as.data.frame(project_structure), row.names = FALSE)\n\n# 11.4.3  代码的执行、缓存与冻结 ----\n# 表　Quarto 常见执行模式及其质量边界\n\nexecution_modes <- tibble::tribble(\n  ~模式, ~主要用途, ~主要风险, ~使用建议,\n  \"普通执行\", \"每次按当前源文件重新计算\", \"耗时较长\", \"保存完整日志并检查失败\",\n  \"cache: true\", \"复用未失效的代码块结果\", \"外部数据变化可能未触发失效\", \"必要时使用 --cache-refresh\",\n  \"freeze: auto/true\", \"全局项目渲染复用已保存结果\", \"旧结果可能掩盖环境或数据变化\", \"定期完整重算并记录更新时间\",\n  \"干净全量复核\", \"在明确环境中重跑整个项目\", \"需要更多时间和依赖\", \"用于最终完整检查\"\n)\n\nprint(as.data.frame(execution_modes), row.names = FALSE)\n\n# 11.4.4  报告的复现与检查 ----\n# 表　可重复报告的软件环境记录示例\n\nquarto_cli_version <- if (nzchar(Sys.which(\"quarto\"))) \"已检测到命令\" else \"未检测到命令\"\n\nrender_environment <- tibble::tibble(\n  组件 = c(\"R\", \"Quarto CLI\", required_packages),\n  版本 = c(\n    paste(R.version$major, R.version$minor, sep = \".\"),\n    quarto_cli_version,\n    vapply(\n      required_packages,\n      \\(package_name) as.character(utils::packageVersion(package_name)),\n      character(1)\n    )\n  )\n)\n\nprint(as.data.frame(render_environment), row.names = FALSE)"
   ],
   [
    371,
    414,
    "# 11.5  综合案例：汽车燃油效率分组报告的批量生成 ----\n# 检查参数化模板路径与各组数值。此脚本不生成报告。\n\n# 11.5.1  研究问题与报告要求 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 11.5.2  参数化报告的基本原理 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 11.5.3  报告模板的编写 ----\n# 打开 resources/reports/ch11/ch11_mtcars_report.qmd，查找 params$cyl_value，核对检查顺序。\n\n# 11.5.4  分组报告的批量生成 ----\n# 查看 scripts/render_ch11_reports.R 中的参数和输出路径。此处只读脚本。\n\n# 11.5.5  报告结果的核对与分析 ----\n# 表　各组汽车燃油效率报告的核对值与预定文件名\n\nproject_file_ch11 <- function(path) {\n  stopifnot(file.exists(path))\n  path\n}\ntemplate_path_ch11 <- project_file_ch11(\"resources/reports/ch11/ch11_mtcars_report.qmd\")\nscript_path_ch11 <- project_file_ch11(\"scripts/render_ch11_reports.R\")\n\n# 直接使用原始 wt（千磅），与模板中重命名后的 weight_1000_lb 同单位。\ngroup_check_ch11 <- function(k) {\n  group_data <- subset(datasets::mtcars, cyl == k)\n  fit_group <- stats::lm(mpg ~ wt, data = group_data)\n  slope_row <- coef(summary(fit_group))[\"wt\", ]\n  tibble::tibble(\n    气缸数 = k,\n    车型数 = stats::nobs(fit_group),\n    斜率估计值 = sprintf(\"%.3f\", slope_row[\"Estimate\"]),\n    `p 值` = sprintf(\"%.3f\", slope_row[\"Pr(>|t|)\"]),\n    输出文件 = sprintf(\"report_cyl_%d.html\", k)\n  )\n}\n\nparameter_plan <- lapply(c(4L, 6L, 8L), group_check_ch11) |>\n  dplyr::bind_rows()\nstopifnot(all(parameter_plan$车型数 == c(11L, 7L, 14L)))\n\nprint(as.data.frame(parameter_plan), row.names = FALSE)"
   ]
  ]
 },
 {
  "id": "ch12",
  "title": "生成式人工智能辅助统计分析",
  "sections": [
   "生成式人工智能辅助统计分析概述",
   "统计分析任务的描述与提示设计",
   "人工智能辅助 R 程序设计与调试",
   "统计分析结果的评价与报告撰写",
   "综合案例：人工智能辅助混凝土抗压强度预测与评价"
  ],
  "sec": 5,
  "name": "复核模型的验证方式",
  "task": "检查混凝土样本中相同配合比的重复记录。预测新配合比时，为什么要把同一配合比划入同一组？",
  "starter": "x <- read.csv(\"concrete.csv\")\nrecipe <- x[setdiff(names(x),c(\"age\",\"compressive_strength\"))]\nprint(nrow(unique(recipe)))\n# TODO 比较舍入到一位小数前后的配合比数，核实被合并的记录。",
  "packages": [],
  "question": "AI 给出的误差能说明新配合比的预测能力吗？",
  "data": "本目录的 gapminder.tsv、concrete.csv 和验证记录",
  "setup": "# 运行准备 ----\nai_dir <- \".\"\nstopifnot(file.exists(\"concrete.csv\"), file.exists(\"gapminder.tsv\"))",
  "snippets": [
   [
    12,
    31,
    "# 12.1  生成式人工智能辅助统计分析概述 ----\n# 读取本地数据，核对亚洲样本数与等权均值。\n\n# 12.1.1  语言模型与统计模型 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 12.1.2  人工智能辅助统计分析的主要方式 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 12.1.3  在 RStudio 中使用人工智能助手 ----\ngap <- read.delim(file.path(ai_dir, \"gapminder.tsv\"),\n                  stringsAsFactors = FALSE)\nstr(gap)                              # 查看数据结构\nstopifnot(nrow(gap) == 1704L, ncol(gap) == 6L,\n          !anyNA(gap), !anyDuplicated(gap[c(\"country\", \"year\")]))\n\nasia <- subset(gap, year == 2007 & continent == \"Asia\")\nprint(nrow(asia))\nprint(round(mean(asia$lifeExp), 2))"
   ],
   [
    32,
    73,
    "# 12.2  统计分析任务的描述与提示设计 ----\n# 沿用 gap，比较合格率分母与人口加权口径。\n\n# 12.2.1  研究问题与计算口径 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 12.2.2  比较回答与补充条件 ----\n# 例 12.1  按批次核对两种比例\n# 依次为 B003、B004、B007、B010 的合格状态\npassed <- c(NA, TRUE, FALSE, TRUE)\nprint(mean(passed, na.rm = TRUE))\nprint(mean(c(NA, NA), na.rm = TRUE))\n\npass_summary <- function(passed) {\n  stopifnot(is.logical(passed))\n  n <- length(passed)\n  k <- sum(!is.na(passed))           # 可判定的批次数\n  s <- sum(passed, na.rm = TRUE)     # 已确认合格的批次数\n  data.frame(\n    total = n, known = k, qualified = s,\n    rate = if (k > 0L) s / k else NA_real_,\n    share = if (n > 0L) s / n else NA_real_\n  )\n}\n\ncases <- list(passed, c(NA, NA), c(FALSE, FALSE), logical(0))\ncheck_pass <- do.call(rbind, lapply(cases, pass_summary))\nstopifnot(\n  identical(check_pass$rate, c(2 / 3, NA_real_, 0, NA_real_)),\n  identical(check_pass$share, c(0.5, 0, 0, NA_real_))\n)\n\n# 12.2.3  分析方案的提出与修订 ----\ng07 <- subset(gap, year == 2007)\ngroups07 <- split(g07, g07$continent)\nlife07 <- do.call(rbind, lapply(groups07, function(d) {\n  w <- weighted.mean(d$lifeExp, d$pop)\n  check <- sum(d$lifeExp * d$pop) / sum(as.numeric(d$pop))\n  stopifnot(abs(w - check) < 1e-10)\n  data.frame(n = nrow(d), equal = mean(d$lifeExp), weighted = w)\n}))"
   ],
   [
    74,
    117,
    "# 12.3  人工智能辅助 R 程序设计与调试 ----\n# 检查滞后、连接键及拟合值，参考本目录离线材料。\n\n# 12.3.1  程序的生成与试运行 ----\npanel12 <- gap[order(gap$country, gap$year), ]\nkey12 <- with(panel12, paste(country, year, sep = \"|\"))\nprev12 <- with(panel12, paste(country, year - 5, sep = \"|\"))\npos12 <- match(prev12, key12)           # 查找同一经济体 5 年前的记录\npanel12$gain <- panel12$lifeExp - panel12$lifeExp[pos12]\npanel12$growth <- 100 * (panel12$gdpPercap /\n                         panel12$gdpPercap[pos12] - 1)\nok12 <- !is.na(pos12)                 # 核对已匹配记录\nj12 <- pos12[ok12]\nstopifnot(all(panel12$country[ok12] == panel12$country[j12]),\n          all(panel12$year[ok12] - panel12$year[j12] == 5))\n\n# 12.3.2  根据错误信息修改程序 ----\n# 例 12.2  以原始行号核对对应关系（教学构造数据）\nraw_data <- data.frame(\n  row_id = 1:4, age = c(3, 7, 14, 28),\n  strength = c(18, 25, 31, 42)\n)\npred_data <- data.frame(\n  row_id = c(4L, 2L), age = c(28, 7), pred = c(39, 26)\n)\njoined <- merge(pred_data, raw_data, by = \"row_id\")\nprint(names(joined))\n\nstopifnot(!anyNA(pred_data$row_id), !anyNA(raw_data$row_id),\n          !anyDuplicated(raw_data$row_id),\n          !anyDuplicated(pred_data$row_id))\ni <- match(pred_data$row_id, raw_data$row_id)\nstopifnot(!anyNA(i), all(pred_data$age == raw_data$age[i]))\npred_data$observed <- raw_data$strength[i]\npred_data$error <- pred_data$observed - pred_data$pred\nstopifnot(all(pred_data$error == c(3, -1)))\n\n# 12.3.3  利用统计关系检验程序 ----\nfit07 <- lm(lifeExp ~ log(gdpPercap), data = g07, weights = pop)\ntest07 <- data.frame(gdpPercap = c(5000, 10000))\nfitted07 <- predict(fit07, newdata = test07)\ndelta07 <- unname(coef(fit07)[2] * log(2))\nstopifnot(abs(diff(fitted07) - delta07) < 1e-9)"
   ],
   [
    118,
    153,
    "# 12.4  统计分析结果的评价与报告撰写 ----\n# 比较分组斜率与交互检验，参照记录表检查结论。\n\n# 12.4.1  统计分析方法的适用性 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 12.4.2  统计推断与检验依据 ----\n# 例 12.4  分别检验各组斜率与比较各组斜率\ncars12 <- transform(mtcars, group = factor(cyl))\nby_group <- split(cars12, cars12$group)\ncoef_check <- do.call(rbind, lapply(by_group, function(d) {\n  fit <- lm(mpg ~ wt, data = d)\n  s <- coef(summary(fit))[\"wt\", ]\n  data.frame(n = nobs(fit), slope = unname(s[1]),\n             p = unname(s[4]))\n}))\ncommon <- lm(mpg ~ wt + group, data = cars12)\nseparate <- lm(mpg ~ wt * group, data = cars12)\nequal_slopes <- anova(common, separate)\nprint(equal_slopes)\n\n# 事先指定的两组比较，以 4 缸组为参照\ntwo <- droplevels(subset(cars12, cyl %in% c(4, 6)))\nf46 <- lm(mpg ~ wt * group, data = two)\nslope_diff <- coef(summary(f46))[\"wt:group6\", ]\nci_diff <- confint(f46, \"wt:group6\")\n\n# 12.4.3  分析报告的修改 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 12.4.4  分析过程的记录与复现 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 12.4.5  数据安全与学术规范 ----\n# 阅读教材本小节，结合下一段示例理解。"
   ],
   [
    154,
    377,
    "# 12.5  综合案例：人工智能辅助混凝土抗压强度预测与评价 ----\n# 按七项原值分组后划分训练与验证集，比对误差和既有核对文件。\n\n# 12.5.1  研究问题与分析任务 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 12.5.2  验证方案的制订与数据划分 ----\n# 综合案例  七项材料用量的数值不预先舍入\nconcrete <- read.csv(file.path(ai_dir, \"concrete.csv\"),\n                     check.names = FALSE)\nmaterials <- c(\"cement\", \"blast_furnace_slag\", \"fly_ash\",\n               \"water\", \"superplasticizer\", \"coarse_aggregate\",\n               \"fine_aggregate\")\nstopifnot(identical(names(concrete),\n                    c(materials, \"age\", \"compressive_strength\")),\n          nrow(concrete) == 1030L, all(concrete$age > 0),\n          all(is.finite(as.matrix(concrete))))\nconcrete$row_id <- seq_len(nrow(concrete))\nmaterial_data <- concrete[materials]\nold_decimal12 <- options(OutDec = \".\")\nconcrete$recipe <- do.call(paste, c(material_data, sep = \"|\"))\nprint(options(old_decimal12))\nage_counts <- tapply(concrete$age, concrete$recipe,\n                     function(v) length(unique(v)))\nrepeated_rows <- sum(duplicated(concrete[1:9]))\nkey_count <- c(original = nrow(unique(material_data)),\n               rounded = nrow(unique(round(material_data, 1))))\nstopifnot(length(unique(concrete$recipe)) == key_count[1],\n          sum(age_counts > 1L) == 182L, repeated_rows == 25L)\nprint(concrete[472:473, c(\"row_id\", \"superplasticizer\", \"age\")])\n\n# 对照逐行划分与按配方划分\nset.seed(20260715, kind = \"Mersenne-Twister\",\n         sample.kind = \"Rejection\")\ntr_rows <- sample.int(nrow(concrete), floor(0.8 * nrow(concrete)))\nin_row_train <- concrete$row_id %in% tr_rows\nseen <- concrete$recipe[!in_row_train] %in%\n        concrete$recipe[in_row_train]\n\n# 复核第 6 章的按配方划分，清单按首次出现顺序排列\nids <- unique(concrete$recipe)\nset.seed(20261022)\ntr_ids <- sample(ids, floor(0.8 * length(ids)))\nin_recipe_train <- concrete$recipe %in% tr_ids\nstopifnot(!any(concrete$recipe[!in_recipe_train] %in% tr_ids))\n\n# 12.5.3  预测模型的建立与程序检验 ----\n# 候选模型只用规定的解释变量，排除行号和配方标识\nfull_formula <- compressive_strength ~ cement + blast_furnace_slag +\n  fly_ash + water + superplasticizer + coarse_aggregate +\n  fine_aggregate + age\next_formula <- update(full_formula,\n                      . ~ . + I(cement^2) + I(water^2) + log(age))\n\npredict_three <- function(tr, va) {\n  full_fit <- lm(full_formula, data = tr)\n  ext_fit <- lm(ext_formula, data = tr)\n  data.frame(\n    row_id = va$row_id, age = va$age, recipe = va$recipe,\n    observed = va$compressive_strength,\n    baseline = mean(tr$compressive_strength),\n    full = unname(predict(full_fit, newdata = va)),\n    extended = unname(predict(ext_fit, newdata = va))\n  )\n}\n\nscore <- function(p) {\n  models <- c(\"baseline\", \"full\", \"extended\")\n  stopifnot(nrow(p) > 0, !anyDuplicated(p$row_id))\n  do.call(rbind, lapply(models, function(m) {\n    e <- p$observed - p[[m]]\n    stopifnot(all(is.finite(e)))\n    data.frame(model = m, RMSE = sqrt(mean(e^2)),\n               MAE = mean(abs(e)), ME = mean(e))\n  }))\n}\n\n# 每次比较中，三个模型使用相同的训练记录和验证记录\np6 <- predict_three(concrete[in_recipe_train, ],\n                    concrete[!in_recipe_train, ])\nresult6 <- score(p6)\n\nrecipes <- sort(ids, method = \"radix\")\none_split <- function(seed) {\n  set.seed(seed)\n  selected <- sample(recipes, round(length(recipes) / 4))\n  in_val <- concrete$recipe %in% selected\n  tr <- concrete[!in_val, ]\n  va <- concrete[in_val, ]\n  stopifnot(length(intersect(tr$recipe, va$recipe)) == 0L)\n  p <- predict_three(tr, va)\n  stopifnot(identical(p$row_id, which(in_val)),\n            identical(p$observed,\n                      concrete$compressive_strength[p$row_id]))\n  list(pred = p, scores = score(p))\n}\nfirst <- one_split(2025)\np <- first$pred\n\n# 以矩阵乘法核对扩展模型的预测，并用误差定义复算 RMSE\ntr <- concrete[!concrete$recipe %in% p$recipe, ]\nva <- concrete[p$row_id, ]\nX <- model.matrix(ext_formula, data = tr)\nZ <- model.matrix(ext_formula, data = va)\nstopifnot(qr(X)$rank == ncol(X), identical(colnames(X), colnames(Z)))\nbeta <- qr.coef(qr(X), tr$compressive_strength)\npred_check <- drop(Z %*% beta)\nrmse_check <- sqrt(sum((p$observed - pred_check)^2) / nrow(p))\ntarget <- first$scores$RMSE[first$scores$model == \"extended\"]\nstopifnot(max(abs(pred_check - p$extended)) < 1e-8,\n          abs(rmse_check - target) < 1e-8)\n\n# 12.5.4  预测误差的比较与评价 ----\n# 20 次中包含上面以 2025 为种子的第一次划分\nseeds <- 2025:2044\nruns <- lapply(seeds, one_split)\nsets <- vapply(runs, function(z) {\n  paste(sort(z$pred$row_id), collapse = \",\")\n}, character(1))\nstopifnot(!anyDuplicated(sets), identical(runs[[1]]$pred, p))\n\ndifferences <- vapply(runs, function(z) {\n  s <- z$scores\n  s$RMSE[s$model == \"extended\"] - s$RMSE[s$model == \"full\"]\n}, numeric(1))\nrepeated_scores <- data.frame(\n  seed = seeds,\n  n = vapply(runs, function(z) nrow(z$pred), integer(1)),\n  t(vapply(runs, function(z) {\n    s <- z$scores\n    setNames(s$RMSE, s$model)\n  }, c(baseline = 0, full = 0, extended = 0))),\n  difference = differences\n)\nprint(colMeans(repeated_scores[c(\"baseline\", \"full\", \"extended\")]))\nprint(\n  c(min = min(differences), mean = mean(differences),\n    max = max(differences))\n)\n\nage_band <- cut(p$age, c(-Inf, 7, 28, Inf),\n                labels = c(\"1-7\", \"8-28\", \"29+\"))\nage_summary <- do.call(rbind, lapply(split(p, age_band), function(z) {\n  s <- score(z)\n  a <- s[s$model == \"extended\", ]\n  data.frame(n = nrow(z), recipes = length(unique(z$recipe)),\n             full = s$RMSE[s$model == \"full\"], extended = a$RMSE,\n             MAE = a$MAE, ME = a$ME)\n}))\n\n# 12.5.5  权重的选择与分析报告的撰写 ----\n# 同一份逐条预测，分别按观测等权和配方等权汇总\ne2 <- (p$observed - p$extended)^2\nrecipe_mse <- tapply(e2, p$recipe, mean)\nweighted_rmse <- c(record = sqrt(mean(e2)),\n                   recipe = sqrt(mean(recipe_mse)))\navg_recipe_rmse <- mean(sqrt(recipe_mse))\nprint(c(weighted_rmse, mean_of_roots = avg_recipe_rmse))\n\n# 核对本章经济与健康资料，未取得源数据时不报告估计值。\nprint(life07)\nprint(panel12[panel12$country == \"China\", c(\"year\", \"gain\", \"growth\")])\nprint(coef(fit07))\nprint(fitted07)\nprint(delta07)\nstopifnot(nrow(asia) == 33L,\n          round(mean(asia$lifeExp), 2) == 70.73,\n          round(life07[\"Asia\", \"weighted\"], 2) == 69.44,\n          round(delta07, 2) == 4.54)\n# 选做绘图。加载本脚本后，已安装 ggplot2 的读者可在控制台调用 plot_life07()。\nplot_life07 <- function() {\n  if (!requireNamespace(\"ggplot2\", quietly = TRUE))\n    stop(\"请先安装 ggplot2，或使用配套的 draw-preston.R。\")\n  library(ggplot2)\n  ggplot(g07, aes(gdpPercap, lifeExp)) +\n    geom_point(aes(size = pop, colour = continent), alpha = 0.7) +\n    scale_size_area(max_size = 10) +\n    scale_colour_manual(values = c(Africa = \"#298BD0\", Americas = \"#F4A460\",\n                                 Asia = \"#00A087\", Europe = \"#A789C4\",\n                                 Oceania = \"#DFB945\")) +\n    theme_classic() + theme(legend.position = \"bottom\", legend.box = \"vertical\") +\n    scale_x_log10() +\n    geom_smooth(aes(group = 1, weight = pop), method = \"lm\",\n                formula = y ~ x, se = FALSE, colour = \"#06134B\", linetype = \"dashed\") +\n    labs(x = \"人均 GDP（美元，对数刻度）\", y = \"预期寿命（岁）\",\n         colour = \"大洲\", size = \"人口数（人）\")\n}\n\n# 汇总结果与逐行核对（本脚本不改写任何数据文件）\nprint(check_pass)\nprint(pred_data)\nprint(coef_check)\nprint(equal_slopes)\nprint(slope_diff)\nprint(ci_diff)\nprint(key_count)\nprint(concrete[472:473, c(\"row_id\", \"superplasticizer\", \"age\")])\nprint(c(shared_rows = sum(seen),\n        shared_recipes = length(unique(concrete$recipe[!in_row_train][seen]))))\nprint(result6)\nprint(first$scores)\nprint(p[which.max(abs(p$observed - p$extended)), ])\nprint(age_summary)\nprint(weighted_rmse)\nprint(avg_recipe_rmse)\nprint(c(min = min(differences), mean = mean(differences), max = max(differences)))\nprint(colMeans(repeated_scores[c(\"baseline\", \"full\", \"extended\")]))\nprint(R.version.string)\n\nif (file.exists(file.path(ai_dir, \"validation-2025.csv\")) &&\n    file.exists(file.path(ai_dir, \"repeated-scores.csv\"))) {\n  reference_p <- read.csv(file.path(ai_dir, \"validation-2025.csv\"),\n                          stringsAsFactors = FALSE)\n  reference_s <- read.csv(file.path(ai_dir, \"repeated-scores.csv\"))\n  stopifnot(identical(p$row_id, reference_p$row_id),\n            identical(p$recipe, reference_p$recipe))\n  for (nm in c(\"age\", \"observed\", \"baseline\", \"full\", \"extended\")) {\n    stopifnot(max(abs(p[[nm]] - reference_p[[nm]])) < 1e-7)\n  }\n  stopifnot(identical(names(reference_s), names(repeated_scores)),\n            max(abs(as.matrix(reference_s) -\n                    as.matrix(repeated_scores))) < 1e-7)\n  message(\"已与配套文件核对 241 条验证记录和 20 次划分的结果。\")\n}"
   ]
  ]
 },
 {
  "id": "ch13",
  "title": "综合统计分析实践",
  "sections": [
   "综合统计分析的基本步骤",
   "案例一：宏观经济监测与通货膨胀率预测",
   "案例二：纺织生产中断纱次数的统计分析"
  ],
  "sec": 2,
  "name": "核对宏观监测网页",
  "task": "在交互页选择中国实际 GDP 增长率，比较 2000 年和 2010 年起算的期间均值。用 R 复算并解释差异。",
  "starter": "wdi <- read.csv(\"data/wdi_macro_20261216.csv\")\ncn <- subset(wdi, country_code == \"CHN\" & year >= 2000 & year <= 2023)\nprint(mean(cn$gdp_growth))\n# TODO 筛选 2010 年及以后的记录，核对页面中的均值。",
  "packages": [
   "broom",
   "dplyr",
   "ggplot2",
   "purrr",
   "readr",
   "tibble",
   "tidyr"
  ],
  "question": "怎样把结果写成可供决策者使用的意见？",
  "data": "data/wdi_macro_20261216.csv 及 R 自带 warpbreaks",
  "setup": "# 运行准备 ----\ndependencies <- c(\"dplyr\", \"tidyr\", \"tibble\", \"purrr\", \"readr\", \"ggplot2\", \"broom\")\nmissing_pkg <- dependencies[!vapply(dependencies, requireNamespace, logical(1), quietly = TRUE)]\nif (length(missing_pkg)) stop(\"请先安装 R 包：\", paste(missing_pkg, collapse = \", \"))\nif (packageVersion(\"ggplot2\") < \"3.4.0\") stop(\"请使用 ggplot2 3.4.0 或更高版本。\")\nlibrary(ggplot2)\n\n# 从本章工程读取数据。\nproject_data_path <- function(file_name) {\n  path <- file.path(\"data\", file_name)\n  stopifnot(file.exists(path))\n  path\n}\n# 书稿中的表格转为控制台输出，统计计算与正文相同。\nbook_table_text <- function(x, digits = 3, widths = NULL, ...) {\n  d <- as.data.frame(x)\n  for (i in seq_along(d)) if (is.numeric(d[[i]])) d[[i]] <- round(d[[i]], digits)\n  print(d, row.names = FALSE)\n  invisible(d)\n}\nbook_table_num <- book_table_text\nformat_num <- function(x, digits = 2) {\n  ifelse(is.na(x), \"\", formatC(x, format = \"f\", digits = digits))\n}\nformat_p_value <- function(x) {\n  ifelse(is.na(x), \"\", ifelse(x < 0.001, \"<0.001\", format_num(x, 3)))\n}\n# 独立运行，沿用系统图形设备，可用 options(book.family = ...) 选本机字体。\nbook_line <- \"#006CB8\"\nbook_ink <- \"#06134B\"\nbook_orange <- \"#C65223\"\nbook_pale <- \"#C9E8FA\"\nnature_colors <- c(book_line, book_orange, \"#00795E\", \"#82549D\",\n                   \"#9A7100\", \"#AF426E\", \"#096577\", \"#556478\")\nbook_fills <- c(\"#298BD0\", \"#F4A460\", \"#00A087\", \"#A789C4\",\n                \"#DFB945\", \"#D583A7\", \"#58A8B2\", \"#929FAF\")\ntheme_book <- function(scale = 1.2) {\n  theme_classic(base_size = 8.5 * scale, base_family = getOption(\"book.family\", \"sans\")) +\n    theme(axis.text = element_text(size = 8 * scale),\n          panel.grid.major.y = element_line(colour = \"#D7DFE7\", linewidth = 0.2),\n          strip.text = element_text(size = 8.2 * scale, colour = book_ink),\n          legend.text = element_text(size = 7.8 * scale),\n          legend.title = element_text(size = 7.8 * scale), legend.position = \"bottom\")\n}\nscale_color_book <- function(..., values = nature_colors) scale_color_manual(..., values = values)\nscale_fill_book <- function(..., values = book_fills) scale_fill_manual(..., values = values)\n# 各图保存在 figures13 中。交互运行时还会显示在 Plots 面板。\nfigures13 <- list()\n# 以下两项案例均需先运行准备段。",
  "snippets": [
   [
    58,
    99,
    "# 13.1  综合统计分析的基本步骤 ----\n# 明确目的、单位、资料来源和评价依据。\n\n# 13.1.1  研究问题的提出与分析目的的确定 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 13.1.2  数据的收集与整理 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 13.1.3  统计分析方法的选择 ----\n\ncapstone_methods <- tibble::tribble(\n  ~研究目的, ~研究问题举例, ~常用统计方法, ~相关章节,\n  \"估计与检验\", \"改用候选工艺后，平均断纱次数的减少量能否超过规定标准？\",\n  \"置信区间与假设检验\", \"第 2 章\",\n  \"描述分布特征\", \"比赛胜分差的平均水平和离散程度如何？\",\n  \"描述性统计分析\", \"第 3 章\",\n  \"度量相关程度\", \"汽车重量与燃油效率的线性相关程度如何？\",\n  \"相关分析\", \"第 3 章\",\n  \"比较组间差异\", \"不同淬火温度下零件的平均硬度有无显著差异？\",\n  \"方差分析\", \"第 4 章\",\n  \"分析数量关系\", \"混凝土的平均抗压强度与材料用量、龄期有何关系？\",\n  \"线性回归分析\", \"第 5、6 章\",\n  \"预测未来水平\", \"未来各季度的电子商务零售额预计为多少？\",\n  \"时间序列分析\", \"第 7 章\",\n  \"衡量相对变动\", \"报告期多种商品的价格总水平比基期变动了多少？\",\n  \"统计指数分析\", \"第 8 章\",\n  \"进行综合评价\", \"如何综合多项指标比较各地区的经济社会发展水平？\",\n  \"多指标综合评价\", \"第 8 章\"\n)\n\nbook_table_text(\n  capstone_methods,\n  widths = c(0.19, 0.43, 0.23, 0.15)\n)\n\n# 13.1.4  分析结果的评价与解释 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 13.1.5  统计分析报告的撰写 ----\n# 阅读教材本小节，结合下一段示例理解。"
   ],
   [
    100,
    394,
    "# 13.2  案例一：宏观经济监测与通货膨胀率预测 ----\n# 从 13.2.2 开始，按经济体和年份核对指标、模型及留出期。\n# 可在浏览器打开 monitor.html 对照期间均值，另见 macro-shiny/app.R。\n\n# 13.2.1  研究背景与分析目的 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 13.2.2  数据来源与指标选取 ----\n\nmacro_vars <- tibble::tribble(\n  ~指标, ~WDI代码, ~统计口径,\n  \"实际 GDP 增长率\", \"NY.GDP.MKTP.KD.ZG\",\n  \"按不变价格计算的 GDP 年增长率（%）\",\n  \"通货膨胀率\", \"FP.CPI.TOTL.ZG\",\n  \"消费者价格指数的年变动率（%）\",\n  \"失业率\", \"SL.UEM.TOTL.ZS\",\n  \"失业人数占劳动力总数的比重（%，国际劳工组织模型估计值）\",\n  \"消费增长率\", \"NE.CON.PRVT.KD.ZG\",\n  \"住户及为住户服务的非营利机构最终消费支出的实际年增长率（%）\",\n  \"出口增长率\", \"NE.EXP.GNFS.KD.ZG\",\n  \"货物和服务出口的实际年增长率（%）\"\n)\nbook_table_text(macro_vars, widths = c(0.23, 0.31, 0.46))\n\n# 13.2.3  数据整理与指标计算 ----\n\nlibrary(ggplot2)\nmacro_raw <- readr::read_csv(\n  project_data_path(\"wdi_macro_20261216.csv\"),\n  show_col_types = FALSE\n) |>\n  dplyr::arrange(country_code, year)\n\n# 核对经济体、年份和记录的唯一性\nstopifnot(\n  setequal(macro_raw$country_code,\n           c(\"CHN\", \"USA\", \"DEU\", \"JPN\", \"IND\", \"BRA\")),\n  !anyDuplicated(macro_raw[c(\"country_code\", \"year\")]),\n  all(is.finite(macro_raw$gdp_growth))\n)\nyears_by_country <- split(macro_raw$year, macro_raw$country_code)\nstopifnot(all(vapply(years_by_country, function(x) {\n  length(x) == 24L && all(x == 2000:2023)\n}, logical(1))))\n\n# 按经济体重新计算两个派生指标，保留原始数据\nmacro_panel <- macro_raw |>\n  dplyr::group_by(country_code) |>\n  dplyr::mutate(\n    lag_inflation = dplyr::lag(inflation),\n    gdp_index = 100 * cumprod(\n      ifelse(year == 2000, 1, 1 + gdp_growth / 100)\n    )\n  ) |>\n  dplyr::ungroup()\n\n# 仅依据回归模型涉及的变量筛选完整观测\nmacro_model_base <- macro_panel |>\n  tidyr::drop_na(inflation, gdp_growth, unemployment, lag_inflation)\n\nmacro_quality <- macro_panel |>\n  dplyr::group_by(经济体 = country) |>\n  dplyr::summarise(\n    观测年数 = dplyr::n(),\n    回归样本量 = sum(complete.cases(\n      inflation, gdp_growth, unemployment, lag_inflation\n    )),\n    消费增长率缺失数 = sum(is.na(consumption_growth)),\n    出口增长率缺失数 = sum(is.na(export_growth)),\n    .groups = \"drop\"\n  )\nbook_table_text(macro_quality)\n\n# 13.2.4  经济增长的趋势分析与指数分析 ----\n\ncountry_colours <- c(\"中国\" = book_line, \"美国\" = book_orange,\n                     \"德国\" = nature_colors[3], \"日本\" = nature_colors[4],\n                     \"印度\" = nature_colors[5], \"巴西\" = nature_colors[6])\nfigures13[[\"fig-ch13-macro-growth-trend\"]] <- ggplot(macro_panel, aes(year, gdp_growth, colour = country)) +\n  geom_hline(yintercept = 0, linetype = \"dashed\", colour = \"grey50\") +\n  geom_line(linewidth = 0.8) +\n  geom_point(size = 1.6) +\n  scale_color_book(values = country_colours, guide = \"none\") +\n  facet_wrap(vars(country), ncol = 3) +\n  scale_x_continuous(breaks = c(2000, 2010, 2020)) +\n  labs(x = \"年份\", y = \"实际 GDP 增长率（%）\") +\n  theme_book()\nif (interactive()) print(figures13[[\"fig-ch13-macro-growth-trend\"]])\n\nindex_2023 <- macro_panel |>\n  dplyr::filter(year == 2023) |>\n  dplyr::arrange(dplyr::desc(gdp_index))\nfigures13[[\"fig-ch13-macro-gdp-index\"]] <- ggplot(macro_panel, aes(year, gdp_index, colour = country,\n                        linetype = country)) +\n  geom_line(linewidth = 0.9) +\n  guides(colour = guide_legend(nrow = 2), linetype = guide_legend(nrow = 2)) +\n  scale_color_book(values = country_colours) +\n  scale_x_continuous(breaks = c(2000, 2005, 2010, 2015, 2020, 2023)) +\n  labs(x = \"年份\", y = \"实际 GDP 定基指数\",\n       colour = \"经济体\", linetype = \"经济体\") +\n  theme_book() +\n  theme(legend.position = \"bottom\")\nif (interactive()) print(figures13[[\"fig-ch13-macro-gdp-index\"]])\n\n# 13.2.5  通货膨胀率的多元线性回归分析 ----\n\nfit_macro_model <- function(data, country_name) {\n  fit <- lm(inflation ~ gdp_growth + unemployment + lag_inflation,\n            data = data, na.action = na.fail)\n  if (fit$rank < length(coef(fit)) || df.residual(fit) <= 0) {\n    stop(country_name, \"的模型无法估计全部系数或残差方差。\")\n  }\n  fit\n}\n\nmacro_models <- macro_model_base |>\n  dplyr::group_by(country, country_code) |>\n  tidyr::nest() |>\n  dplyr::ungroup() |>\n  dplyr::mutate(\n    model = purrr::map2(data, country, fit_macro_model),\n    tidy = purrr::map(model, ~ broom::tidy(.x, conf.int = TRUE)),\n    glance = purrr::map(model, broom::glance),\n    augment = purrr::map2(model, data, ~ broom::augment(.x, data = .y))\n  )\n\nmacro_fit_table <- macro_models |>\n  dplyr::select(country, glance) |>\n  tidyr::unnest(glance) |>\n  dplyr::transmute(\n    经济体 = country, 样本量 = nobs,\n    决定系数 = r.squared, 调整决定系数 = adj.r.squared,\n    残差标准误 = sigma, 整体检验p值 = format_p_value(p.value)\n  )\nindia_r2 <- macro_models$glance[[match(\"印度\", macro_models$country)]]$r.squared\nchina_r2 <- macro_models$glance[[match(\"中国\", macro_models$country)]]$r.squared\nbook_table_num(macro_fit_table, digits = 3)\n\nmacro_residuals <- macro_models |>\n  dplyr::select(country, augment) |>\n  tidyr::unnest(augment)\n\nlargest_resid <- macro_residuals[which.max(abs(macro_residuals$.std.resid)), ]\nfigures13[[\"fig-ch13-macro-residual-time\"]] <- ggplot(macro_residuals, aes(year, .std.resid, colour = country)) +\n  geom_hline(yintercept = 0, linetype = \"dashed\") +\n  geom_line(linewidth = 0.8) +\n  geom_point(size = 1.6) +\n  scale_color_book(values = country_colours, guide = \"none\") +\n  facet_wrap(vars(country), ncol = 3) +\n  scale_x_continuous(breaks = c(2005, 2015, 2023)) +\n  labs(x = \"年份\", y = \"标准化残差\") +\n  theme_book()\nif (interactive()) print(figures13[[\"fig-ch13-macro-residual-time\"]])\n\nmacro_gdp_coef <- macro_models |>\n  dplyr::select(country, tidy) |>\n  tidyr::unnest(tidy) |>\n  dplyr::filter(term == \"gdp_growth\")\nchina_coef <- dplyr::filter(macro_gdp_coef, country == \"中国\")\nfigures13[[\"fig-ch13-macro-gdp-coef\"]] <- ggplot(macro_gdp_coef, aes(reorder(country, estimate), estimate, colour = country)) +\n  geom_hline(yintercept = 0, linetype = \"dashed\") +\n  geom_pointrange(aes(ymin = conf.low, ymax = conf.high), linewidth = 0.8) +\n  scale_color_book(values = country_colours, guide = \"none\") +\n  coord_flip() +\n  labs(x = NULL, y = \"实际 GDP 增长率的回归系数\") +\n  theme_book()\nif (interactive()) print(figures13[[\"fig-ch13-macro-gdp-coef\"]])\n\n# 13.2.6  回归结果的敏感性分析 ----\n\nchina_data <- subset(macro_model_base, country == \"中国\")\n\n# 保持回归方程不变，分别选取两个时期的资料\ncompare_period <- function(first_year) {\n  dat <- subset(china_data, year >= first_year & year <= 2023)\n  fit <- fit_macro_model(dat, \"中国\")\n  ci <- confint(fit, \"gdp_growth\", level = 0.95)\n\n  data.frame(\n    研究时期 = paste0(first_year, \"—2023\"),\n    回归样本年份 = paste0(min(dat$year), \"—\", max(dat$year)),\n    样本量 = nobs(fit),\n    系数估计值 = unname(coef(fit)[\"gdp_growth\"]),\n    下限 = ci[1, 1], 上限 = ci[1, 2]\n  )\n}\n\nperiod_results <- rbind(compare_period(2000), compare_period(2010))\n\nperiod_table <- period_results |>\n  dplyr::transmute(\n    研究时期, 回归样本年份, 样本量,\n    系数估计值 = format_num(系数估计值, 3),\n    `95% 置信区间` = paste0(\"[\", format_num(下限, 3), \", \",\n                         format_num(上限, 3), \"]\")\n  )\nbook_table_text(period_table)\n\n# 13.2.7  通货膨胀率的预测及效果评价 ----\n\ninflation_case <- macro_panel |>\n  dplyr::filter(country == \"中国\") |>\n  dplyr::arrange(year) |>\n  dplyr::select(year, inflation)\nstopifnot(all(is.finite(inflation_case$inflation)))\n\n# 从同一起点向后预测 h 期\npredict_inflation <- function(y, h) {\n  fit <- stats::arima(y, order = c(1, 0, 0), include.mean = TRUE)\n  pred <- stats::predict(fit, n.ahead = h)\n  data.frame(\n    naive = rep(tail(y, 1), h),\n    ar1 = as.numeric(pred$pred),\n    se = as.numeric(pred$se)\n  )\n}\n\ntrain <- subset(inflation_case, year <= 2018)\nvalid <- subset(inflation_case, year > 2018)\nvalidation <- cbind(\n  valid, predict_inflation(train$inflation, nrow(valid))\n)\n\n# 取同一次预测的前 h 期，分别计算两种方法的误差\nscore_inflation <- function(d, h) {\n  z <- head(d, h)\n  e <- cbind(z$inflation - z$naive, z$inflation - z$ar1)\n  data.frame(\n    验证期 = paste0(min(z$year), \"—\", max(z$year), \"年\"),\n    预测方法 = c(\"朴素预测法\", \"AR(1) 模型\"),\n    RMSE = sqrt(colMeans(e^2)),\n    MAE = colMeans(abs(e))\n  )\n}\n\nscore3 <- score_inflation(validation, 3)\nscore5 <- score_inflation(validation, 5)\nbest3 <- order(score3$RMSE, score3$MAE)[1]\nbest5 <- order(score5$RMSE, score5$MAE)[1]\nselected_forecast_model <- score3$预测方法[best3]\n\nbook_table_num(rbind(score3, score5), digits = 3)\n\ninflation_forecast <- predict_inflation(inflation_case$inflation, 3)\ninflation_forecast$year <- 2024:2026\nmargin <- qnorm(0.975) * inflation_forecast$se\ninflation_forecast$lwr <- inflation_forecast$ar1 - margin\ninflation_forecast$upr <- inflation_forecast$ar1 + margin\n\nforecast_table <- inflation_forecast |>\n  dplyr::transmute(\n    年份 = as.character(year), 朴素预测法 = naive, `AR(1) 模型` = ar1,\n    `AR(1) 模型的 95% 预测区间` = paste0(\n      \"[\", format_num(lwr, 2), \", \", format_num(upr, 2), \"]\"\n    )\n  )\nbook_table_num(forecast_table, digits = 2)\n\nfigures13[[\"fig-ch13-inflation-forecast\"]] <- ggplot(inflation_forecast, aes(x = year)) +\n  geom_ribbon(aes(ymin = lwr, ymax = upr),\n              fill = book_pale, alpha = 0.88) +\n  geom_line(data = inflation_case, aes(y = inflation), colour = book_line, linewidth = 0.7) +\n  geom_point(data = inflation_case, aes(y = inflation), colour = book_line, size = 1.6) +\n  geom_vline(xintercept = 2023.5, linetype = \"dotted\") +\n  geom_line(aes(y = naive, colour = \"朴素预测法\", linetype = \"朴素预测法\"), linewidth = 0.9) +\n  geom_line(aes(y = ar1, colour = \"AR(1) 模型\", linetype = \"AR(1) 模型\"), linewidth = 0.9) +\n  scale_color_book(values = c(\"朴素预测法\" = book_orange, \"AR(1) 模型\" = nature_colors[3])) +\n  scale_linetype_manual(values = c(\"朴素预测法\" = \"dashed\",\n                                  \"AR(1) 模型\" = \"solid\")) +\n  scale_x_continuous(breaks = c(2000, 2005, 2010, 2015, 2020, 2023, 2026)) +\n  labs(x = \"年份\", y = \"通货膨胀率（%）\", linetype = \"预测方法\", colour = \"预测方法\") +\n  theme_book() +\n  theme(legend.position = \"bottom\")\nif (interactive()) print(figures13[[\"fig-ch13-inflation-forecast\"]])\n\n# 13.2.8  宏观经济监测报告的撰写 ----\n# 阅读教材本小节，结合下一段示例理解。\n\n# 13.2.9  利用 Shiny 展示宏观经济监测结果 ----\n\nchina_growth <- subset(macro_panel, country_code == \"CHN\")\ngrowth_summary <- function(first_year) {\n  d <- subset(china_growth, year >= first_year & year <= 2023)\n  data.frame(\n    考察时期 = paste0(first_year, \"—2023\"),\n    年数 = nrow(d),\n    算术均值 = mean(d$gdp_growth),\n    最大值 = max(d$gdp_growth),\n    最大值年份 = as.character(d$year[which.max(d$gdp_growth)])\n  )\n}\ngrowth_periods <- rbind(growth_summary(2000), growth_summary(2010))\n\nbook_table_num(growth_periods, digits = 2)"
   ],
   [
    395,
    594,
    "# 13.3  案例二：纺织生产中断纱次数的统计分析 ----\n# 先执行运行准备，再从 13.3.1 顺序运行。历史独立观测只用于组合比较。\n# 教材现行工艺为 A–M，候选包括 A–H、B–H。习题 8 另以 B–M 为对照。\n\n# 13.3.1  研究背景与试验资料 ----\n\nquality_dictionary <- tibble::tribble(\n  ~变量, ~含义, ~取值说明,\n  \"breaks\", \"断纱次数\", \"织造固定长度纱线时的断纱次数\",\n  \"wool\", \"羊毛类型\", \"A 型、B 型\",\n  \"tension\", \"张力水平\", \"低（L）、中（M）、高（H）\"\n)\nbook_table_text(quality_dictionary)\n\n# 13.3.2  数据整理与描述性分析 ----\n\nquality_data <- datasets::warpbreaks\nquality_data$wool <- factor(quality_data$wool, levels = c(\"A\", \"B\"))\nquality_data$tension <- factor(quality_data$tension,\n                               levels = c(\"L\", \"M\", \"H\"))\n\n# 检查有无缺失值以及每种组合是否均有 9 个观测值\nstopifnot(!anyNA(quality_data),\n          all(with(quality_data, table(wool, tension)) == 9L))\n\nquality_summary <- quality_data |>\n  dplyr::group_by(wool, tension) |>\n  dplyr::summarise(\n    n = dplyr::n(), avg = mean(breaks), s = sd(breaks),\n    low = min(breaks), high = max(breaks), .groups = \"drop\"\n  )\n\nquality_table <- quality_summary\nnames(quality_table) <- c(\"羊毛类型\", \"张力水平\", \"织机数\", \"均值\",\n                          \"标准差\", \"最小值\", \"最大值\")\nbook_table_num(quality_table, digits = 2)\n\nfigures13[[\"fig-ch13-quality-boxplot\"]] <- ggplot(quality_data, aes(tension, breaks, fill = wool)) +\n  geom_boxplot(width = 0.70, colour = book_ink, linewidth = 0.32,\n               outlier.size = 1.0) +\n  scale_fill_book(values = c(A = book_fills[1], B = book_fills[2])) +\n  scale_x_discrete(labels = c(L = \"低\", M = \"中\", H = \"高\")) +\n  labs(x = \"张力水平\", y = \"断纱次数（次）\", fill = \"羊毛类型\") +\n  theme_book()\nif (interactive()) print(figures13[[\"fig-ch13-quality-boxplot\"]])\n\nquality_interaction <- quality_summary |>\n  dplyr::mutate(margin = qt(0.975, n - 1) * s / sqrt(n))\ndodge13 <- position_dodge(width = 0.13)\nfigures13[[\"fig-ch13-quality-interaction\"]] <- ggplot(quality_interaction,\n                  aes(tension, avg, group = wool, colour = wool)) +\n  geom_line(aes(linetype = wool), position = dodge13, linewidth = 0.48) +\n  geom_errorbar(aes(ymin = avg - margin, ymax = avg + margin),\n                position = dodge13, width = 0.08, linewidth = 0.32) +\n  geom_point(aes(shape = wool), position = dodge13, size = 1.75) +\n  scale_x_discrete(labels = c(L = \"低\", M = \"中\", H = \"高\")) +\n  scale_color_book(values = c(A = book_line, B = book_orange)) +\n  scale_shape_manual(values = c(A = 16, B = 17)) +\n  scale_linetype_manual(values = c(A = \"solid\", B = \"42\")) +\n  labs(x = \"张力水平\", y = \"平均断纱次数（次）\",\n       colour = \"羊毛类型\", shape = \"羊毛类型\", linetype = \"羊毛类型\") +\n  theme_book()\nif (interactive()) print(figures13[[\"fig-ch13-quality-interaction\"]])\n\n# 13.3.3  双因素方差分析与模型诊断 ----\n\nquality_aov <- aov(breaks ~ wool * tension, data = quality_data)\nquality_anova <- anova(quality_aov)\n\nquality_aov_table <- data.frame(\n  变异来源 = c(\"羊毛类型\", \"张力水平\", \"羊毛类型 × 张力水平\", \"误差\"),\n  自由度 = quality_anova$Df,\n  平方和 = format_num(quality_anova[[\"Sum Sq\"]], 2),\n  均方 = format_num(quality_anova[[\"Mean Sq\"]], 2),\n  `F 值` = format_num(quality_anova[[\"F value\"]], 3),\n  `p 值` = format_num(quality_anova[[\"Pr(>F)\"]], 4),\n  check.names = FALSE\n)\nbook_table_text(quality_aov_table)\n\nquality_diag <- data.frame(\n  fit = fitted(quality_aov), res = residuals(quality_aov),\n  std = rstandard(quality_aov)\n)\nfigures13[[\"fig-ch13-quality-residuals-1\"]] <- ggplot(quality_diag, aes(fit, res)) +\n  geom_hline(yintercept = 0, linetype = \"dashed\") +\n  geom_point(colour = book_line, size = 1.4, alpha = 0.75) +\n  labs(x = \"拟合值\", y = \"残差\") +\n  theme_book()\nif (interactive()) print(figures13[[\"fig-ch13-quality-residuals-1\"]])\nfigures13[[\"fig-ch13-quality-residuals-2\"]] <- ggplot(quality_diag, aes(sample = std)) +\n  stat_qq(colour = book_line, size = 1.4) +\n  stat_qq_line(colour = book_ink, linewidth = 0.38) +\n  labs(x = \"理论分位数\", y = \"标准化残差\") +\n  theme_book()\nif (interactive()) print(figures13[[\"fig-ch13-quality-residuals-2\"]])\n\n# 13.3.4  回归模型与交互作用的解释 ----\n\n# 拟合含交互项的回归模型，以 A 型羊毛和低张力为参考水平\nquality_lm <- lm(\n  breaks ~ wool * tension, data = quality_data,\n  contrasts = list(wool = \"contr.treatment\", tension = \"contr.treatment\")\n)\n\n# 联合检验两个交互项的系数是否均为 0\nquality_add <- lm(breaks ~ wool + tension, data = quality_data)\nquality_test <- anova(quality_add, quality_lm)\n\nquality_coef <- coef(summary(quality_lm))\nquality_ci <- confint(quality_lm)\nquality_coef_table <- data.frame(\n  模型项 = c(\"截距\", \"B 型羊毛\", \"中张力\", \"高张力\",\n             \"B 型羊毛 × 中张力\", \"B 型羊毛 × 高张力\"),\n  估计值 = format_num(quality_coef[, 1]),\n  标准误 = format_num(quality_coef[, 2]),\n  `95% 置信区间` = paste0(\"[\", format_num(quality_ci[, 1]), \", \",\n                         format_num(quality_ci[, 2]), \"]\"),\n  row.names = NULL, check.names = FALSE\n)\nbook_table_text(quality_coef_table)\n\nquality_poisson <- glm(breaks ~ wool * tension, data = quality_data,\n                       family = poisson(link = \"log\"))\nquality_dispersion <- sum(residuals(quality_poisson, type = \"pearson\")^2) /\n  df.residual(quality_poisson)\n\n# 13.3.5  工艺组合的比较与选择 ----\n\ncandidate_grid <- quality_summary[c(\"wool\", \"tension\")]\ncandidate_predictions <- candidate_grid |>\n  dplyr::mutate(fit = predict(quality_lm, newdata = candidate_grid)) |>\n  dplyr::arrange(fit)\nprint(candidate_predictions)\n\n# 对六种组合的全部 15 对均值差进行图基多重比较\nquality_pairs <- TukeyHSD(quality_aov, which = \"wool:tension\",\n                          conf.level = 0.95)\nquality_all_pairs <- quality_pairs[[\"wool:tension\"]]\n\n# 提取 A–H、B–H 分别与 A–M 比较的结果\nquality_selected <- quality_all_pairs[\n  c(\"A:H-A:M\", \"B:H-A:M\"), , drop = FALSE\n]\n\n# 按现行工艺减去拟采用工艺计算减少量\nquality_reduction <- data.frame(\n  方案 = c(\"A–H\", \"B–H\"),\n  减少量 = -quality_selected[, \"diff\"],\n  下限 = -quality_selected[, \"upr\"],\n  上限 = -quality_selected[, \"lwr\"],\n  row.names = NULL\n)\n\ncandidate_table <- quality_reduction |>\n  dplyr::transmute(\n    工艺组合 = 方案,\n    调整内容 = c(\"仅提高张力\", \"更换羊毛类型并提高张力\"),\n    `减少量估计值（次）` = format_num(减少量),\n    `95% 同时置信区间（次）` = paste0(\n      \"[\", format_num(下限), \", \", format_num(上限), \"]\"\n    )\n  )\nbook_table_text(candidate_table)\n\n# 需要核对其余比较时，可在控制台输入 quality_all_pairs 查看全部 15 项结果。\n\n# 13.3.6  确认试验的设计 ----\n\npair_plan <- power.t.test(\n  delta = 8 - 5, sd = 6,\n  sig.level = 0.025, power = 0.80,\n  type = \"one.sample\", alternative = \"one.sided\"\n)\nn_pairs <- ceiling(pair_plan$n)\ncat(\"所需织机对数：\", n_pairs, \"，合计\", 2 * n_pairs, \"台。\\n\")\n\n# 13.3.7  工艺改进效果的评价与实际意义 ----\n# 阅读 confirmation/使用说明.txt。只在另行取得 A–M 和 B–H 配对数据后再做检验。\n\n# 13.3.8  工艺改进建议与分析报告 ----\n\nfigures13[[\"fig-ch13-report-reduction\"]] <- ggplot(quality_reduction, aes(x = 减少量, y = 方案, colour = 方案)) +\n  geom_vline(xintercept = 0, linewidth = 0.5) +\n  geom_vline(xintercept = 5, colour = book_ink, linetype = \"dashed\", linewidth = 0.7) +\n  geom_segment(aes(x = 下限, xend = 上限, yend = 方案),\n               linewidth = 0.9) +\n  geom_point(size = 3) +\n  scale_color_book(values = c(\"A–H\" = book_line, \"B–H\" = book_orange), guide = \"none\") +\n  scale_x_continuous(breaks = seq(-15, 20, 5)) +\n  labs(x = \"平均断纱次数减少量（次）\", y = \"调整方案\") +\n  theme_book()\nif (interactive()) print(figures13[[\"fig-ch13-report-reduction\"]])\n\n# 进一步练习 ---------------------------------------------------\n# 若要重新显示某幅图，可以执行 print(figures13[[\"fig-ch13-report-reduction\"]])。\n# 在控制台输入 names(figures13) 可查看全部图名。导出前请自行指定文件名。\n# ggsave(\"growth.png\", plot = figures13[[\"fig-ch13-macro-growth-trend\"]],\n#        width = 9, height = 5.5, dpi = 300, bg = \"white\")\n# 启动应用请打开 macro-shiny/app.R，在 RStudio 中单击 Run App。"
   ]
  ]
 }
];
const indexTerms = [
 [
  "白噪声（white noise）",
  "",
  [
   "7.2"
  ]
 ],
 [
  "变异系数（coefficient of variation，CV）",
  "",
  [
   "2.1.3",
   "3.2.2"
  ]
 ],
 [
  "标准差（standard deviation，SD）",
  "",
  [
   "2.3.1",
   "3.2.2",
   "2.4.4"
  ]
 ],
 [
  "标准误（standard error，SE）",
  "",
  [
   "2.4.2",
   "2.4.3",
   "2.4.4",
   "10.4.3"
  ]
 ],
 [
  "残差（residual）",
  "",
  [
   "5.3.1",
   "6.3.4"
  ]
 ],
 [
  "参数（parameter）",
  "",
  [
   "2.1.2"
  ]
 ],
 [
  "参数化报告（parameterized report）",
  "",
  [
   "11.5.2"
  ]
 ],
 [
  "差分（differencing）",
  "",
  [
   "7.2"
  ]
 ],
 [
  "差分自回归移动平均模型（autoregressive integrated moving average model，ARIMA）",
  "",
  [
   "7.2"
  ]
 ],
 [
  "长格式（long format）",
  "",
  [
   "9.3.4"
  ]
 ],
 [
  "抽样分布（sampling distribution）",
  "",
  [
   "2.1.2",
   "2.4.1",
   "2.4.3"
  ]
 ],
 [
  "抽样框（sampling frame）",
  "",
  [
   "2.1.1"
  ]
 ],
 [
  "抽样误差（sampling error）",
  "",
  [
   "2.1.1"
  ]
 ],
 [
  "大语言模型（large language model，LLM）",
  "",
  [
   "12.1.1"
  ]
 ],
 [
  "点估计（point estimation）",
  "",
  [
   "2.4.4"
  ]
 ],
 [
  "冻结（freeze）",
  "",
  [
   "11.4.3"
  ]
 ],
 [
  "动态报告（dynamic report）",
  "",
  [
   "11.1"
  ]
 ],
 [
  "多重比较（multiple comparisons）",
  "",
  [
   "4.2.6",
   "4.4.3"
  ]
 ],
 [
  "多重共线性（multicollinearity）",
  "",
  [
   "6.5.1"
  ]
 ],
 [
  "方差（variance）",
  "",
  [
   "2.3.1",
   "3.2.2"
  ]
 ],
 [
  "方差分析（analysis of variance，ANOVA）",
  "",
  [
   "4.1",
   "4.2"
  ]
 ],
 [
  "方差膨胀因子（variance inflation factor，VIF）",
  "",
  [
   "6.5.2"
  ]
 ],
 [
  "分布函数（cumulative distribution function，CDF）",
  "",
  [
   "2.2.1"
  ]
 ],
 [
  "分位数（quantile）",
  "",
  [
   "2.2.4",
   "3.2.1"
  ]
 ],
 [
  "峰度（kurtosis）",
  "",
  [
   "3.2.3"
  ]
 ],
 [
  "覆盖率（coverage probability）",
  "",
  [
   "10.4.2"
  ]
 ],
 [
  "概率密度函数（probability density function）",
  "",
  [
   "2.2.3"
  ]
 ],
 [
  "固定构成指数（fixed composition index）",
  "",
  [
   "8.4"
  ]
 ],
 [
  "函数（function）",
  "",
  [
   "10.1.2"
  ]
 ],
 [
  "缓存（cache）",
  "",
  [
   "11.4.3"
  ]
 ],
 [
  "季节变动（seasonal variation）",
  "",
  [
   "7.1"
  ]
 ],
 [
  "季节调整（seasonal adjustment）",
  "",
  [
   "7.3"
  ]
 ],
 [
  "季节指数（seasonal index）",
  "",
  [
   "7.3"
  ]
 ],
 [
  "基期（base period）",
  "",
  [
   "8.1"
  ]
 ],
 [
  "假设检验（hypothesis testing）",
  "",
  [
   "2.4.4",
   "4.2"
  ]
 ],
 [
  "简单随机抽样（simple random sampling）",
  "",
  [
   "2.1.1"
  ]
 ],
 [
  "简单效应（simple effect）",
  "",
  [
   "4.3.4",
   "4.4.3"
  ]
 ],
 [
  "检验功效（statistical power）",
  "",
  [
   "2.4.4",
   "13.3.6"
  ]
 ],
 [
  "交叉验证（cross-validation，CV）",
  "",
  [
   "6.6.1",
   "5.5.3"
  ]
 ],
 [
  "交互作用（interaction）",
  "",
  [
   "4.3.1",
   "13.3.3",
   "13.3.4"
  ]
 ],
 [
  "结构影响指数（structural effect index）",
  "",
  [
   "8.4"
  ]
 ],
 [
  "决定系数（coefficient of determination，R²）",
  "",
  [
   "5.2.2",
   "6.3.1"
  ]
 ],
 [
  "均方根误差（root mean squared error，RMSE）",
  "",
  [
   "7.4",
   "12.5.3"
  ]
 ],
 [
  "可变构成指数（variable composition index）",
  "",
  [
   "8.4"
  ]
 ],
 [
  "宽格式（wide format）",
  "",
  [
   "9.3.4"
  ]
 ],
 [
  "宽平稳（weak stationarity）",
  "",
  [
   "7.2"
  ]
 ],
 [
  "拉氏指数（Laspeyres index）",
  "",
  [
   "8.2",
   "8.3"
  ]
 ],
 [
  "岭回归（ridge regression）",
  "",
  [
   "6.6.1"
  ]
 ],
 [
  "蒙特卡洛模拟（Monte Carlo simulation）",
  "",
  [
   "10.4.2"
  ]
 ],
 [
  "描述统计（descriptive statistics）",
  "",
  [
   "1.1",
   "3.1"
  ]
 ],
 [
  "敏感性分析（sensitivity analysis）",
  "",
  [
   "13.2.6",
   "5.5.2"
  ]
 ],
 [
  "拟合值（fitted value）",
  "",
  [
   "5.3.1"
  ]
 ],
 [
  "帕氏指数（Paasche index）",
  "",
  [
   "8.2",
   "8.3"
  ]
 ],
 [
  "偏度（skewness）",
  "",
  [
   "3.2.3"
  ]
 ],
 [
  "偏回归系数（partial regression coefficient）",
  "",
  [
   "6.2.5"
  ]
 ],
 [
  "偏最小二乘回归（partial least squares regression，PLS）",
  "",
  [
   "6.6.3"
  ]
 ],
 [
  "平均绝对误差（mean absolute error，MAE）",
  "",
  [
   "7.4",
   "12.5.3"
  ]
 ],
 [
  "平均指数（average of individual indices）",
  "",
  [
   "8.2"
  ]
 ],
 [
  "p 值（p-value）",
  "",
  [
   "2.4.4",
   "4.2"
  ]
 ],
 [
  "强影响点（influential point）",
  "",
  [
   "5.3.3",
   "5.5.2"
  ]
 ],
 [
  "权重（weight）",
  "",
  [
   "8.5"
  ]
 ],
 [
  "确认试验（confirmation experiment）",
  "",
  [
   "13.3.6"
  ]
 ],
 [
  "缺失机制（missingness mechanism）",
  "",
  [
   "3.4.1"
  ]
 ],
 [
  "缺失值（missing value）",
  "",
  [
   "3.4",
   "9.2"
  ]
 ],
 [
  "区间估计（interval estimation）",
  "",
  [
   "2.4.4"
  ]
 ],
 [
  "熵权法（entropy weighting method）",
  "",
  [
   "8.5",
   "8.6.3"
  ]
 ],
 [
  "上下文（context）",
  "",
  [
   "12.2.1"
  ]
 ],
 [
  "生成式人工智能（generative artificial intelligence，生成式 AI）",
  "",
  [
   "12.1"
  ]
 ],
 [
  "试验单位（experimental unit）",
  "",
  [
   "4.1.1",
   "13.3.6"
  ]
 ],
 [
  "水平（level）",
  "",
  [
   "4.1.1"
  ]
 ],
 [
  "数学期望（mathematical expectation）",
  "",
  [
   "2.3.1"
  ]
 ],
 [
  "四分位间距（interquartile range，IQR）",
  "",
  [
   "3.2.2"
  ]
 ],
 [
  "随机变量（random variable）",
  "",
  [
   "2.2.1"
  ]
 ],
 [
  "探索性数据分析（exploratory data analysis，EDA）",
  "",
  [
   "3.1"
  ]
 ],
 [
  "提示（prompt）",
  "",
  [
   "12.2.1"
  ]
 ],
 [
  "条件关联（conditional association）",
  "",
  [
   "6.1.1",
   "6.2.5"
  ]
 ],
 [
  "同度量因素（commensurating factor）",
  "",
  [
   "8.2"
  ]
 ],
 [
  "统计量（statistic）",
  "",
  [
   "2.1.2"
  ]
 ],
 [
  "统计推断（statistical inference）",
  "",
  [
   "1.1",
   "2.4.4"
  ]
 ],
 [
  "统计指数（statistical index）",
  "",
  [
   "8.1"
  ]
 ],
 [
  "显著性水平（significance level）",
  "",
  [
   "2.4.4",
   "4.2"
  ]
 ],
 [
  "相关系数（correlation coefficient）",
  "",
  [
   "2.3.2",
   "3.5"
  ]
 ],
 [
  "效应量（effect size）",
  "",
  [
   "4.2.5"
  ]
 ],
 [
  "协方差（covariance）",
  "",
  [
   "2.3.2",
   "3.5.2"
  ]
 ],
 [
  "训练集（training set）",
  "",
  [
   "6.7.5",
   "12.5.2"
  ]
 ],
 [
  "验证集（validation set）",
  "",
  [
   "7.5",
   "12.5.2"
  ]
 ],
 [
  "样本（sample）",
  "",
  [
   "2.1.1"
  ]
 ],
 [
  "样本量（sample size）",
  "",
  [
   "2.1.1"
  ]
 ],
 [
  "异常值（outlier）",
  "",
  [
   "3.4",
   "9.2"
  ]
 ],
 [
  "因果关系（causal relationship）",
  "",
  [
   "1.1",
   "3.5.3"
  ]
 ],
 [
  "因素（factor）",
  "",
  [
   "4.1.1"
  ]
 ],
 [
  "有限总体修正系数（finite population correction）",
  "",
  [
   "2.4.2",
   "2.4.4"
  ]
 ],
 [
  "预测区间（prediction interval，PI）",
  "",
  [
   "5.4.2",
   "7.5"
  ]
 ],
 [
  "预测误差（forecast error）",
  "",
  [
   "7.4",
   "13.2.7"
  ]
 ],
 [
  "整洁数据（tidy data）",
  "",
  [
   "9.1.1"
  ]
 ],
 [
  "正则化（regularization）",
  "",
  [
   "6.6.1"
  ]
 ],
 [
  "指数平滑（exponential smoothing）",
  "",
  [
   "7.4",
   "7.5"
  ]
 ],
 [
  "指数体系（index system）",
  "",
  [
   "8.3",
   "8.4"
  ]
 ],
 [
  "置信区间（confidence interval，CI）",
  "",
  [
   "2.4.4",
   "5.4.1"
  ]
 ],
 [
  "主成分分析（principal component analysis，PCA）",
  "",
  [
   "8.5",
   "8.6.2"
  ]
 ],
 [
  "主成分回归（principal component regression，PCR）",
  "",
  [
   "6.6.2"
  ]
 ],
 [
  "主键（primary key）",
  "",
  [
   "9.1.1"
  ]
 ],
 [
  "主效应（main effect）",
  "",
  [
   "4.3.1"
  ]
 ],
 [
  "自回归移动平均模型（autoregressive moving average model，ARMA）",
  "",
  [
   "7.2"
  ]
 ],
 [
  "自相关（autocorrelation）",
  "",
  [
   "7.2",
   "7.5"
  ]
 ],
 [
  "自助法（bootstrap）",
  "",
  [
   "10.4.3"
  ]
 ],
 [
  "综合指数（aggregative index）",
  "",
  [
   "8.2"
  ]
 ],
 [
  "总体（population）",
  "",
  [
   "2.1.1"
  ]
 ],
 [
  "最小二乘法（least squares method）",
  "",
  [
   "5.1.4",
   "6.2.3"
  ]
 ],
 [
  "作用域（scope）",
  "",
  [
   "10.1.4"
  ]
 ],
 [
  "getwd()、list.files()、file.exists()",
  "查看工作目录、列出目录内容、检查文件是否存在。",
  [
   "A.2.3"
  ]
 ],
 [
  "install.packages()、library()、help()",
  "安装程序包、加载程序包、查阅帮助文档。",
  [
   "A.5"
  ]
 ],
 [
  "c()、seq()、rep()",
  "组合元素、生成序列、按指定方式重复元素。",
  [
   "A.4.1"
  ]
 ],
 [
  "length()",
  "返回向量中的元素个数，例中用于核对总体和样本的大小。",
  [
   "2.1.1"
  ]
 ],
 [
  "matrix()、factor()、data.frame()、list()",
  "创建矩阵、因子、数据框和列表。因子用于表示分类变量。",
  [
   "A.4"
  ]
 ],
 [
  "str()、dim()、names()、head()",
  "查看内部结构、维度、名称及前几条记录。",
  [
   "A.4.6"
  ]
 ],
 [
  "read.csv()、write.csv()、source()",
  "读写 CSV 文件，或执行保存在文件中的 R 脚本。",
  [
   "A.6"
  ]
 ],
 [
  "dbinom()、pbinom()",
  "分别计算二项分布的点概率与累积概率。",
  [
   "2.2.2",
   "2.2.4"
  ]
 ],
 [
  "dpois()、ppois()",
  "分别计算泊松分布的点概率与累积概率。",
  [
   "2.2.2",
   "2.2.4"
  ]
 ],
 [
  "dunif()、punif()",
  "分别计算均匀分布的概率密度与累积概率。",
  [
   "2.2.4"
  ]
 ],
 [
  "dexp()、pexp()",
  "分别计算指数分布的概率密度与累积概率。",
  [
   "2.2.3",
   "2.2.4"
  ]
 ],
 [
  "dnorm()",
  "计算正态分布的概率密度。",
  [
   "2.2.3",
   "2.2.4"
  ]
 ],
 [
  "pnorm()、qnorm()",
  "分别计算正态分布的累积概率与分位数。例中用于双侧检验和置信区间的计算。",
  [
   "2.2.4",
   "2.4.4"
  ]
 ],
 [
  "set.seed()、rnorm()、sample()",
  "设置随机数种子、生成正态随机数、从给定数据中抽样。",
  [
   "2.1.1",
   "10.4"
  ]
 ],
 [
  "replicate()",
  "反复计算指定表达式，汇集各次结果。",
  [
   "2.4.3"
  ]
 ],
 [
  "shapiro.test()、car::leveneTest()",
  "分别用于残差的正态性检验和各组方差的齐性检验。",
  [
   "4.2.4"
  ]
 ],
 [
  "power.t.test()",
  "进行 t 检验的功效分析。例中对配对差值作单样本检验，估算所需的织机对数。",
  [
   "13.3.6"
  ]
 ],
 [
  "mean()",
  "计算均值。",
  [
   "2.1.2",
   "3.2.1",
   "3.3"
  ]
 ],
 [
  "median()",
  "计算中位数。",
  [
   "3.2.1",
   "3.3"
  ]
 ],
 [
  "var()、sd()",
  "分别计算样本方差和样本标准差。",
  [
   "2.1.2",
   "3.2.2"
  ]
 ],
 [
  "IQR()",
  "计算四分位间距。",
  [
   "3.2.2"
  ]
 ],
 [
  "mad()",
  "计算中位数绝对偏差。设置 constant = 1 可得到未经缩放的结果。",
  [
   "3.2.2"
  ]
 ],
 [
  "quantile()",
  "计算指定分位数，例中用上下四分位数确定异常值的判断界限。",
  [
   "3.4.2"
  ]
 ],
 [
  "scale()",
  "按列进行中心化和尺度变换，默认减去均值后除以样本标准差。",
  [
   "3.2.4"
  ]
 ],
 [
  "cor()",
  "计算两个变量的相关系数或多个变量的相关矩阵。",
  [
   "3.5"
  ]
 ],
 [
  "aov()",
  "拟合方差分析模型。",
  [
   "4.2.3"
  ]
 ],
 [
  "oneway.test()",
  "比较多个总体均值，默认采用韦尔奇单因素方差分析。",
  [
   "4.2.4"
  ]
 ],
 [
  "TukeyHSD()",
  "进行图基多重比较，给出各组均值差的同时置信区间和调整后的 p 值。",
  [
   "4.2.6"
  ]
 ],
 [
  "lm()",
  "拟合一元或多元线性回归模型。",
  [
   "5.1.5",
   "6.2.4"
  ]
 ],
 [
  "rstandard()、hatvalues()、cooks.distance()",
  "提取标准化残差、杠杆值和库克距离，检查异常观测与强影响点。",
  [
   "5.3.3"
  ]
 ],
 [
  "predict()",
  "对线性模型，interval 设为 \"confidence\" 时求平均响应的置信区间，设为 \"prediction\" 时求个体响应的预测区间。",
  [
   "5.4.3"
  ]
 ],
 [
  "anova()",
  "比较嵌套线性模型，例中检验三组的回归斜率是否相同。",
  [
   "12.4.2"
  ]
 ],
 [
  "confint()",
  "计算模型参数的置信区间，如回归系数或用交互项表示的斜率差的置信区间。",
  [
   "5.2.4",
   "12.4.2"
  ]
 ],
 [
  "MASS::boxcox()",
  "考察响应变量的 Box–Cox 幂变换，辅助选择变换参数。",
  [
   "6.4.1"
  ]
 ],
 [
  "stats::step()",
  "按信息准则逐步增减模型中的项，默认采用 AIC。",
  [
   "6.4.3"
  ]
 ],
 [
  "car::vif()",
  "计算方差膨胀因子，辅助判断解释变量间的线性依赖程度。",
  [
   "6.5.2"
  ]
 ],
 [
  "glmnet::cv.glmnet()",
  "用交叉验证选择惩罚参数。例中设 alpha = 0，拟合岭回归模型。",
  [
   "6.6.1"
  ]
 ],
 [
  "pls::plsr()",
  "拟合偏最小二乘回归模型。",
  [
   "6.6.3"
  ]
 ],
 [
  "glm()、poisson()",
  "拟合广义线性模型。例中用 poisson() 指定泊松分布族，检查断纱次数的过度离散现象。",
  [
   "13.3.4"
  ]
 ],
 [
  "ts()、window()、acf()",
  "建立等间隔时间序列、截取指定时段、计算样本自相关系数。",
  [
   "7.5"
  ]
 ],
 [
  "stats::arima()",
  "拟合 ARIMA 模型。两例分别拟合 ARIMA(1,1,0) 与 AR(1) 模型。",
  [
   "7.2.5",
   "13.2.7"
  ]
 ],
 [
  "stats::filter()、decompose()、stl()",
  "分别用于线性滤波（如移动平均）、经典分解和基于局部回归的季节分解。",
  [
   "7.3"
  ]
 ],
 [
  "HoltWinters()、forecast::forecast()、forecast::snaive()",
  "拟合指数平滑模型，根据模型作出预测，并用季节朴素法作对照。",
  [
   "7.5"
  ]
 ],
 [
  "weighted.mean()",
  "计算个体指数的加权算术平均数，或按不同权数计算各组水平的加权平均数。",
  [
   "8.2.2",
   "8.4.3"
  ]
 ],
 [
  "prcomp()",
  "进行主成分分析，提取载荷和得分，用于综合评价或构建主成分回归模型。",
  [
   "8.6.2",
   "6.6.2"
  ]
 ],
 [
  "sweep()、colSums()",
  "按行或列对数组进行运算、计算列和。例中用于指标标准化和熵权计算。",
  [
   "8.6.3"
  ]
 ],
 [
  "readr::read_csv()、readxl::read_excel()",
  "分别读取 CSV 文件和 Excel 工作表。",
  [
   "9.1"
  ]
 ],
 [
  "is.na()、complete.cases()、duplicated()",
  "检查元素是否缺失、判断各行是否完整、识别重复记录。",
  [
   "9.2"
  ]
 ],
 [
  "dplyr::filter()、dplyr::select()、dplyr::mutate()",
  "按条件选行、选择变量、创建或修改变量。",
  [
   "9.3"
  ]
 ],
 [
  "dplyr::group_by()、dplyr::summarise()",
  "指定分组变量，按组计算统计量。",
  [
   "9.3.3"
  ]
 ],
 [
  "tidyr::pivot_longer()、tidyr::pivot_wider()",
  "分别将宽格式数据转为长格式、将长格式数据转为宽格式。",
  [
   "9.3.4"
  ]
 ],
 [
  "dplyr::left_join()",
  "按连接键补充右表字段，保留左表的全部记录。",
  [
   "9.3.5"
  ]
 ],
 [
  "ggplot2::ggplot()、ggplot2::aes()、ggplot2::geom_point()、ggplot2::ggsave()",
  "建立图形、设置图形属性映射、添加散点图层、保存图形。",
  [
   "9.4"
  ]
 ],
 [
  "apply()、lapply()",
  "按矩阵的行或列计算，或对列表中的元素逐一调用函数并返回列表。",
  [
   "10.2.4"
  ]
 ],
 [
  "purrr::map()",
  "将函数依次作用于各元素，返回列表。例中按气缸数批量拟合回归模型。",
  [
   "10.2.4",
   "10.5.3"
  ]
 ],
 [
  "stopifnot()、tryCatch()",
  "前者检查指定条件是否满足，后者可捕获错误并执行相应的处理。",
  [
   "10.3"
  ]
 ],
 [
  "broom::tidy()、broom::glance()",
  "分别按回归系数和按模型整理结果，提取系数估计值和整体拟合指标。",
  [
   "11.3.3",
   "13.2.5"
  ]
 ],
 [
  "broom::augment()",
  "将拟合值、残差等逐条观测的结果补充到数据表中。",
  [
   "13.2.5"
  ]
 ],
 [
  "quarto::quarto_render()",
  "向报告模板传入参数，按组生成报告。",
  [
   "11.5.4"
  ]
 ]
];
