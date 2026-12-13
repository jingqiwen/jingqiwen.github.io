% 多光束干涉分析与外延层厚度计算
clear; clc; close all;

% 参数设置
c = 3e8; % 光速 (m/s)
n_si = 3.5; % 硅折射率
n_sic = 2.6; % 碳化硅折射率


lambda_si = linspace(3, 6, 500) * 1e-6; % 波长范围 3-6 μm
d_si1 = 5e-6; % 硅外延层厚度1 (5μm)
d_si2 = 10e-6; % 硅外延层厚度2 (10μm)


lambda_sic = linspace(3, 6, 500) * 1e-6; % 波长范围 3-6 μm
d_sic1 = 9.6e-6; % 碳化硅外延层厚度1 (9.6μm)
d_sic2 = 47.1e-6; % 碳化硅外延层厚度2 (47.1μm)

% 计算反射光谱 - 双光束模型
R_si1_double = double_beam_model(lambda_si, n_si, d_si1);
R_si2_double = double_beam_model(lambda_si, n_si, d_si2);
R_sic1_double = double_beam_model(lambda_sic, n_sic, d_sic1);
R_sic2_double = double_beam_model(lambda_sic, n_sic, d_sic2);

% 计算反射光谱 - 多光束模型
R_si1_multi = multi_beam_model(lambda_si, n_si, d_si1, 0.3, 0.2);
R_si2_multi = multi_beam_model(lambda_si, n_si, d_si2, 0.3, 0.2);
R_sic1_multi = multi_beam_model(lambda_sic, n_sic, d_sic1, 0.17, 0.1);
R_sic2_multi = multi_beam_model(lambda_sic, n_sic, d_sic2, 0.17, 0.1);

% 绘制结果
figure('Position', [100, 100, 1200, 800]);

% 硅晶圆片结果
subplot(2,2,1);
plot(lambda_si*1e6, R_si1_double, 'b-', 'LineWidth', 1.5);
hold on;
plot(lambda_si*1e6, R_si1_multi, 'r--', 'LineWidth', 1.5);
title('硅外延层厚度 5μm');
xlabel('波长 (μm)');
ylabel('反射率');
legend('双光束模型', '多光束模型');
grid on;

subplot(2,2,2);
plot(lambda_si*1e6, R_si2_double, 'b-', 'LineWidth', 1.5);
hold on;
plot(lambda_si*1e6, R_si2_multi, 'r--', 'LineWidth', 1.5);
title('硅外延层厚度 10μm');
xlabel('波长 (μm)');
ylabel('反射率');
legend('双光束模型', '多光束模型');
grid on;

% 碳化硅晶圆片结果
subplot(2,2,3);
plot(lambda_sic*1e6, R_sic1_double, 'b-', 'LineWidth', 1.5);
hold on;
plot(lambda_sic*1e6, R_sic1_multi, 'r--', 'LineWidth', 1.5);
title('碳化硅外延层厚度 9.6μm');
xlabel('波长 (μm)');
ylabel('反射率');
legend('双光束模型', '多光束模型');
grid on;

subplot(2,2,4);
plot(lambda_sic*1e6, R_sic2_double, 'b-', 'LineWidth', 1.5);
hold on;
plot(lambda_sic*1e6, R_sic2_multi, 'r--', 'LineWidth', 1.5);
title('碳化硅外延层厚度 47.1μm');
xlabel('波长 (μm)');
ylabel('反射率');
legend('双光束模型', '多光束模型');
grid on;

% 生成三维图形 - 反射率随波长和厚度变化
figure('Position', [100, 100, 1200, 500]);
d_range = linspace(1, 50, 100) * 1e-6; % 厚度范围 1-50 μm
lambda_range = linspace(3, 6, 100) * 1e-6; % 波长范围 3-6 μm

[D, L] = meshgrid(d_range, lambda_range);
R_3D = zeros(size(D));

for i = 1:size(D, 1)
    for j = 1:size(D, 2)
        R_3D(i, j) = multi_beam_model(L(i, j), n_sic, D(i, j), 0.17, 0.1);
    end
end

% 绘制三维曲面
subplot(1,2,1);
surf(D*1e6, L*1e6, R_3D, 'EdgeColor', 'none');
xlabel('厚度 (μm)');
ylabel('波长 (μm)');
zlabel('反射率');
title('碳化硅反射率随厚度和波长变化');
colormap(jet);
colorbar;
view(-30, 30);

% 绘制等高线图
subplot(1,2,2);
contourf(D*1e6, L*1e6, R_3D, 20);
xlabel('厚度 (μm)');
ylabel('波长 (μm)');
title('碳化硅反射率等高线图');
colormap(jet);
colorbar;

% 计算厚度 - 使用多光束模型拟合
% 对于硅晶圆片
estimated_d_si1 = fit_thickness_multi_beam(lambda_si, R_si1_multi, n_si, 0.3, 0.2);
estimated_d_si2 = fit_thickness_multi_beam(lambda_si, R_si2_multi, n_si, 0.3, 0.2);

% 对于碳化硅晶圆片
estimated_d_sic1 = fit_thickness_multi_beam(lambda_sic, R_sic1_multi, n_sic, 0.17, 0.1);
estimated_d_sic2 = fit_thickness_multi_beam(lambda_sic, R_sic2_multi, n_sic, 0.17, 0.1);

fprintf('硅外延层厚度计算结果:\n');
fprintf('真实厚度1: %.2f μm, 计算厚度1: %.2f μm, 误差: %.2f%%\n', ...
    d_si1*1e6, estimated_d_si1*1e6, abs(d_si1-estimated_d_si1)/d_si1*100);
fprintf('真实厚度2: %.2f μm, 计算厚度2: %.2f μm, 误差: %.2f%%\n', ...
    d_si2*1e6, estimated_d_si2*1e6, abs(d_si2-estimated_d_si2)/d_si2*100);

fprintf('\n碳化硅外延层厚度计算结果:\n');
fprintf('真实厚度1: %.2f μm, 计算厚度1: %.2f μm, 误差: %.2f%%\n', ...
    d_sic1*1e6, estimated_d_sic1*1e6, abs(d_sic1-estimated_d_sic1)/d_sic1*100);
fprintf('真实厚度2: %.2f μm, 计算厚度2: %.2f μm, 误差: %.2f%%\n', ...
    d_sic2*1e6, estimated_d_sic2*1e6, abs(d_sic2-estimated_d_sic2)/d_sic2*100);

% 双光束干涉模型函数
function R = double_beam_model(lambda, n, d)
    % 双光束干涉模型
    % lambda: 波长 (m)
    % n: 折射率
    % d: 厚度 (m)

    delta = 4 * pi * n * d ./ lambda;
    R = 0.5 * (1 - cos(delta));
end

% 多光束干涉模型函数
function R = multi_beam_model(lambda, n, d, R1, R2)
    % 多光束干涉模型
    % lambda: 波长 (m)
    % n: 折射率
    % d: 厚度 (m)
    % R1: 表面反射率
    % R2: 衬底反射率

    delta = 4 * pi * n * d ./ lambda;
    F = (4 * sqrt(R1 * R2)) / ((1 - R1) * (1 - R2));
    R = (R1 + R2 + 2 * sqrt(R1 * R2) * cos(delta)) ./ ...
        (1 + R1 * R2 + 2 * sqrt(R1 * R2) * cos(delta));
end

% 厚度拟合函数 - 多光束模型
function estimated_d = fit_thickness_multi_beam(lambda, R_measured, n, R1, R2)
    % 使用多光束模型拟合厚度
    % lambda: 波长数组 (m)
    % R_measured: 测量的反射率数组
    % n: 折射率
    % R1: 表面反射率
    % R2: 衬底反射率

    % 定义误差函数
    error_func = @(d) sum((multi_beam_model(lambda, n, d, R1, R2) - R_measured).^2);

    % 使用fminsearch寻找最小误差
    options = optimset('Display', 'off', 'TolX', 1e-10);
    estimated_d = fminsearch(error_func, mean(lambda)/(4*n), options);
end
